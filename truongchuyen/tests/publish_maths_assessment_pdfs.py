"""Publish thirty-two bilingual assessment PDFs for sixteen A01-C01/C02/C05/C06 lessons.

Each assessment PDF contains exactly 20 original questions and an end-of-test
explanation key. Student website does not offer a Print/Save PDF control.
"""
from __future__ import annotations
import functools
import http.server
import pathlib
import socketserver
import threading
import fitz
from playwright.sync_api import sync_playwright

ROOT=pathlib.Path(__file__).resolve().parents[2]
BOOKS=ROOT/"truongchuyen"/"maths"/"books"
PORT=18749
PARTS=("A01-C01-S1","A01-C01-S2","A01-C01-S3","A01-C02-S1","A01-C02-S2","A01-C02-S3","A01-C03-S1","A01-C03-S2","A01-C05-S1","A01-C05-S2","A01-C05-S3",
       "A01-C06-S1","A01-C06-S2","A01-C06-S3","A01-C06-S4","A01-C06-S5")
LANGS=(("vi","VIE"),("en","EN"))

def render(browser,part,lang,suffix):
    page=browser.new_page(viewport={"width":1100,"height":850},
                         locale="vi-VN" if lang=="vi" else "en-US")
    errors=[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    try:
        url=f"http://127.0.0.1:{PORT}/truongchuyen/maths/assessments.html?part={part}&lang={lang}"
        page.goto(url,wait_until="domcontentloaded",timeout=45000)
        page.locator("#mQuizQuestions fieldset").last.wait_for(timeout=18000)
        if page.locator("#mQuizQuestions fieldset").count()!=20:
            raise RuntimeError(f"{part}/{suffix}: expected 20 questions")
        page.evaluate("""(language) => {
          const id = new URLSearchParams(location.search).get("part");
          const code = id.slice(0,7);
          const p = window.VTALENT_MATH_ASSESSMENTS.chapters[code]?.parts.find(x => x.id === id);
          if (!p || p.questions.length!==20) throw new Error('Missing authored 20-question set');
          const target = document.createElement('section');
          target.id = "mPDFSolutionKey";
          const title=document.createElement('h2');
          title.textContent= language==='vi'?'Đáp án và giải thích đầy đủ':'Answers and complete explanations';
          target.appendChild(title);
          p.questions.forEach((q,i)=>{
            const shift=(i*7+3)%4;
            const letter="ABCD"[(q.answer-shift+4)%4];
            const answer=language==='vi'?q.options[q.answer]:(q.optionsEn||q.options)[q.answer];
            const exp=language==='vi'?q.explanationVi:q.explanationEn;
            const box=document.createElement('div');
            box.className='m-pdf-solution';
            const strong=document.createElement('strong');
            strong.textContent=(i+1)+'. '+letter+' — '+answer;
            const detail=document.createElement('p');
            detail.textContent=exp;
            box.append(strong,detail);target.appendChild(box);
          });
          if (p.writtenTaskVi) {
            const prompt=document.createElement("div");
            prompt.className="m-pdf-transfer";
            const t=document.createElement("h3");
            t.textContent=language==="vi"?"Bài vận dụng tự luận (không chấm tự động)":"Written transfer challenge (not machine graded)";
            const question=document.createElement("p");
            question.textContent=language==="vi"?p.writtenTaskVi:p.writtenTaskEn;
            prompt.append(t,question);
            target.appendChild(prompt);
          }
          document.querySelector('#mQuizForm').insertAdjacentElement('afterend',target);
        }""",lang)
        if errors:raise RuntimeError(f"{part}/{suffix}: JS errors {errors[:3]}")
        if page.locator("#mPDFSolutionKey .m-pdf-solution").count()!=20:
            raise RuntimeError("Incomplete answer key")
        page.add_style_tag(content="""@page{size:A4;margin:17mm 16mm}
          @media print{
          .header,.m-footer,.m-quiz-picker,.m-actions,.m-compact-hero .m-stats,
          .m-link-row,#mQuizSubmit,#mQuizReset,#mQuizFeedback{display:none!important}
          body.maths-site #mQuizForm{display:block!important}
          #mQuizQuestions{display:block!important}
          .m-quiz-question{display:block!important;background:#fffdf7!important;
            border:1px solid #c3b99d!important;border-left:3px solid #9b7846!important;
            margin:10px 0!important;padding:12px 14px!important;break-inside:avoid}
          .m-choice-list{display:grid!important;grid-template-columns:1fr 1fr!important;gap:4px!important}
          .m-quiz-choice{border:0!important;background:transparent!important;
            padding:2px 5px!important;min-height:0}
          .m-quiz-choice input{display:none!important}
          .m-quiz-intro h2{font-size:22px!important}
          .m-quiz-intro p{font-size:11px!important}
          .m-notice{padding:10px!important;font-size:10px!important}
          .m-section{padding:8px 0!important}
          .mPDFSolutionKey h2,#mPDFSolutionKey h2{font-size:21px;page-break-before:always;color:#285f56}
          .m-pdf-solution{break-inside:avoid;padding:9px 0;border-bottom:1px solid #ddd;font-size:12px}
          .m-pdf-solution p{margin:6px 0;line-height:1.55}
          .m-pdf-transfer{margin-top:20px;page-break-before:always;font-size:12px}
          .shell{max-width:100%!important}
          }
        """)
        page.evaluate("() => document.fonts.ready")
        page.emulate_media(media="print")
        dest=BOOKS/f"VTalent_Maths_Assessment_{part}_{suffix}.pdf"
        raw=page.pdf(path=str(dest),format="A4",print_background=True,
                     margin={"top":"14mm","right":"15mm","bottom":"16mm","left":"15mm"},
                     prefer_css_page_size=True)
        if len(raw)<15000:raise RuntimeError(f"{dest.name}: empty PDF")
        with fitz.open(dest) as doc:
            if not (2<=len(doc)<=35):raise RuntimeError(f"{dest.name}: invalid page count {len(doc)}")
            text="\n".join(p.get_text() for p in doc)
            if not (len(text)>1000 and ("20." in text)):
                raise RuntimeError(f"{dest.name}: missing question or solution content")
            print(f"OK {part}/{suffix}: 20 problems + 20 end explanations, {len(doc)} pages, {len(raw)} bytes",flush=True)
    finally:
        page.close()

def main():
    BOOKS.mkdir(parents=True,exist_ok=True)
    handler=functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(ROOT))
    class Server(socketserver.ThreadingTCPServer):
        allow_reuse_address=True
        daemon_threads=True
    with Server(("127.0.0.1",PORT),handler) as server:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as playwright:
                browser=playwright.chromium.launch(headless=True,args=["--no-sandbox"])
                try:
                    for part in PARTS:
                        for lang,suffix in LANGS:render(browser,part,lang,suffix)
                finally:browser.close()
        finally:server.shutdown()

if __name__=="__main__":main()
