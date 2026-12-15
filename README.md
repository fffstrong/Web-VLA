# Web-VLA: Pretraining Generalist Vision-Language-Action Models on In-the-Wild Internet Videos

Official project page repository for **Web-VLA**.

- **Authors**: Feng Jiang\*, YuAn Wang\*‡, Yuntian Wang\*, Yue Zhang, Shangbin Xie, Yu Sun†, Yifan Xie, Qian Li, Ruijun Zhang, Siyuan Ma, Xueyu Song, Yunpeng Mei, Yuanqi Yao, Jiabao Lu, Zhenhao Shen, Haocheng Wang, Fan Xu, Jiaqi Liang, Ruihai Wu‡
- **Affiliations**: Peking University · ByteDance · University of California, Berkeley

## Highlights
- **85,243 Hours (41.87M Episodes)** of 3D-annotated in-the-wild Internet manipulation videos distilled from **1.5M raw hours** (63.5% third-person footage).
- **Unified Cross-Embodiment Architecture**: Single shared `DiT-Base` diffusion action expert over a unified `212-D` state / `192-D` action space across human hands, parallel-jaw grippers, and 22-DoF multi-fingered dexterous hands.
- **State-of-the-Art Generalization**: **76.22%** Random (C2R) / **85.10%** Clean / **80.66%** Average across 50 tasks on **RoboTwin 2.0 (#1)**, plus **+13.7** and **+17.8** percentage-point real-world OOD improvements over $\pi_{0.5}$ on PiPER and Sharpa Wave 22-DoF dexterous hands.
