import numpy as np
from scipy.stats import ttest_ind
rng = np.random.default_rng(641)
R = 10000
for n in [100,200,400,600,800]:
    for d in [.2,.3,.4,.5]:
        x = rng.normal(d,1,(R,n//2))
        y = rng.normal(0,1,(R,n//2))
        power = (ttest_ind(x,y,axis=1,equal_var=False).pvalue < .05).mean()
        print(n,d,round(float(power),3))
