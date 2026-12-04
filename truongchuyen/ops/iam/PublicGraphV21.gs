/* Public-source concept crosswalk, proposed relations only. No learner data or protected task catalog. */
function vtPublicGraph21(){return {
  "version": "VT-KG-IR-2.1",
  "status": "PROPOSED_CROSSWALK",
  "nodes": [
    {
      "id": "VT-SCALE",
      "labelVI": "Đồng dạng và tỉ lệ",
      "labelEN": "Similarity and scaling",
      "source": "IR-01"
    },
    {
      "id": "IR02-C01",
      "labelVI": "Tỉ lệ và affine",
      "labelEN": "Proportion and affine"
    },
    {
      "id": "IR02-C02",
      "labelVI": "Nhận dạng tham số",
      "labelEN": "Parameter identification"
    },
    {
      "id": "IR02-C03",
      "labelVI": "Mô hình cạnh tranh",
      "labelEN": "Rival models"
    },
    {
      "id": "IR02-C04",
      "labelVI": "Thiết kế phép thử",
      "labelEN": "Experiment design"
    },
    {
      "id": "IR02-C05",
      "labelVI": "Độ nhạy",
      "labelEN": "Sensitivity"
    },
    {
      "id": "IR02-C06",
      "labelVI": "Kiểm chứng",
      "labelEN": "Validation"
    },
    {
      "id": "EXP-04",
      "labelVI": "Phân biệt mô hình vật lý",
      "labelEN": "Physical model discrimination",
      "source": "Physics knowledge map"
    }
  ],
  "edges": [
    {
      "from": "VT-SCALE",
      "to": "IR02-C01",
      "type": "CONNECTION"
    },
    {
      "from": "IR02-C01",
      "to": "IR02-C02",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C02",
      "to": "IR02-C03",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C03",
      "to": "IR02-C04",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C02",
      "to": "IR02-C05",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C04",
      "to": "IR02-C06",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C05",
      "to": "IR02-C06",
      "type": "PREREQUISITE"
    },
    {
      "from": "IR02-C04",
      "to": "EXP-04",
      "type": "CONNECTION"
    },
    {
      "from": "IR02-C06",
      "to": "EXP-04",
      "type": "CONNECTION"
    }
  ],
  "tasks": [
    {
      "id": "IR-01-W01",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-01-W02",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-01-R01",
      "version": "1.0",
      "skillId": "VT-SCALE",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/index.html"
    },
    {
      "id": "IR-02-W01",
      "version": "1.0",
      "skillId": "IR02-C03",
      "kind": "PUBLIC_WORKED",
      "source": "truongchuyen/teaching-studio/ir-02.html"
    }
  ],
  "provenance": [
    {
      "path": "truongchuyen/teaching-studio/index.html",
      "blob": "f9b208682f66178c5ae4ba6bab895a11e36de9e1"
    },
    {
      "path": "truongchuyen/teaching-studio/ir-02.html",
      "blob": "d2cf6843bcab75919caf4ed70ec2eabf5778ce43"
    },
    {
      "path": "truongchuyen/physics/physics-knowledge-map-v723w.html",
      "blob": "e79ca6dc757cf2aac0f1257ff86400259e3dc44f"
    }
  ],
  "note": "Curated proposed relations, not a validated learning progression. Public tasks cannot certify independent capability. Private assessment catalog remains in private storage; no private task contents or IDs committed."
};}
if(typeof module!=="undefined")module.exports={vtPublicGraph21};
