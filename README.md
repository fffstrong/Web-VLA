# Web-VLA: Pretraining Generalist Vision-Language-Action Models on In-the-Wild Internet Videos

**[Project Page](https://fffstrong.github.io/Web-VLA/)** · **[Paper (PDF)](https://fffstrong.github.io/Web-VLA/Web_VLA.pdf)** · **[arXiv](https://arxiv.org/abs/2612.25745)** · **[Code](https://github.com/fffstrong/webvla)**

- **Authors**: Feng Jiang\*<sup>1,2</sup>, YuAn Wang\*‡<sup>2</sup>, Yuntian Wang\*<sup>2</sup>, Yue Zhang<sup>2</sup>, Shawn Xie<sup>1</sup>, Yu Sun†<sup>2</sup>, Yifan Xie<sup>2</sup>, Qian Li<sup>2</sup>, Ruijun Zhang<sup>2</sup>, Siyuan Ma<sup>2</sup>, Xueyu Song<sup>2</sup>, Yunpeng Mei<sup>2</sup>, Yuanqi Yao<sup>2</sup>, Jasper Lu<sup>1</sup>, Zhenhao Shen<sup>1</sup>, Haocheng Wang<sup>3</sup>, Jinzhong Gu<sup>3</sup>, Jiaqi Liang<sup>1</sup>, Ruihai Wu‡<sup>3</sup>
- **Affiliations**: <sup>1</sup>Peking University · <sup>2</sup>ByteDance · <sup>3</sup>University of California, Berkeley
- **Correspondence**: `wyayuanwang@126.com`, `ruihai@berkeley.edu`

## Highlights
- **85,243 Hours (41.87M Episodes)** of 3D-annotated in-the-wild Internet manipulation videos distilled from **1.5M raw hours** (63.5% third-person footage).
- **Unified Cross-Embodiment Architecture**: Single shared `DiT-Base` diffusion action expert over a unified `212-D` state / `192-D` action space across human hands, parallel-jaw grippers, and 22-DoF multi-fingered dexterous hands.
- **State-of-the-Art Generalization**: **76.22%** Random (C2R) / **85.10%** Clean / **80.66%** Average across 50 tasks on **RoboTwin 2.0 (VLA #1 🏆)**, plus **+13.7** and **+17.8** percentage-point real-world OOD improvements over $\pi_{0.5}$ on PiPER and Sharpa Wave 22-DoF dexterous hands.
