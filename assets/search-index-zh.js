window.RISE_SEARCH_INDEX = [
  {
    "title": "概览",
    "pageTitle": "概览",
    "url": "index.html#overview",
    "text": "RISE（Relatedness Inference through Sequence Encoding）是一个直接从基因型概率（GP）推断亲缘关系的深度学习框架。它联合预测九类亲缘关系等级——无亲缘关系、亲子、全同胞以及二级至七级亲属——输出亲缘关系分类结果，并可选输出 IBD 片段。 项目内容 代码仓库https://github.com/3JinDi/RISE-python，发布版本 v0.1.1 预训练权重随包内置权重 RISE.pth 为state_dict 格式，安装后自动加载，SHA-256 为 e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52"
  },
  {
    "title": "适用范围",
    "pageTitle": "概览",
    "url": "index.html#scope",
    "text": "本方法面向使用低覆盖全基因组测序数据的用户（包括使用 GLIMPSE2 填充结果生成基因型概率的用户），也适用于高密度 SNP 芯片数据。全基因组测序数据建议提取 1240K SNP 位点集作为输入，使其与模型训练时的位点构成保持一致并降低计算开销；模型本身按标记密度自适应分箱，不会随机删减位点。对于高密度芯片，提供该芯片面板的全部位点即可。 输入位点无需也不建议做 MAF（次要等位基因频率）过滤，转换工具本身也不做 MAF、缺失率或哈温平衡过滤。但不进行这些群体遗传学过滤不等于忽略格式质量：多等位位点、插入缺失变异、重复物理坐标或畸形的基因型概率会导致文件被拒绝，需在转换前完成基础清洗。 输入不需要单倍型定相（phasing），提供非定相的基因型概率 GP 即可；同时 GP 概率值本身需合法，转换器不会把和不为 1 的概率自动缩放到和为 1。只有 GT 没有 GP 的 VCF 也可转换，识别出的二倍体 GT 会被转为独热概率，但硬分型会丢失位点不确定性信息，在低测序深度或高错误率数据上不推荐使用。 方法仅处理 1–22 号常染色体（自动跳过 X、Y、MT 等），完整推理要求输入目录下 22 个染色体 HDF5 文件齐全（仅做部分染色体转换的输出只用于调试）。数据质量适用范围方面，0.5× 测序深度经填充后仍能获得较稳定的预测，0.1× 极低深度下预测接近多数类基线，不建议据此下结论；分型错误率在 0.5%–2% 范围内表现稳健，达到 5% 时性能下降。 调整批大小参数 --batch-size 一般不会改变预测结论，它只影响每次同时计算的样本对数量和显存占用；浮点并行计算下可能出现极微小的数值尾差，但不改变模型分箱或输入位点。"
  },
  {
    "title": "使用",
    "pageTitle": "概览",
    "url": "index.html#usage",
    "text": "可以使用从包中导入的 Python 函数来运行。数据预处理、安装与运行步骤分别见以下三个章节： 数据预处理：介绍如何将数据转换为模型读取的 HDF5 输入。用户输入数据应基于人类参考基因组版本 GRCh37 准备，所有 SNP 坐标均需对应这一参考版本；若从低覆盖测序读段或已发表的 BAM 文件出发，推荐采用基准测试中的填充流程生成 GP，即使用 GLIMPSE2 配合千人基因组计划 Phase 3 参考面板；其他填充方法或参考面板下的表现尚未经过系统评估。 安装：介绍 Linux 与 Conda 下的运行环境配置、PyTorch 与 CUDA 版本匹配以及核心依赖安装，提供从 GitHub 直接 pip 安装和克隆源码运行两种方式。章节还单独说明 mamba-ssm 扩展的安装与常见问题处理，并给出显存需求参考和安装后的模型自检方法。 运行：介绍预训练权重的加载方式，以及通过文件列表、指定单对或全部两两组合三种模式运行预测的方法。条目参数涵盖计算设备、批大小、输出路径与 IBD 片段导出开关，章节同时给出命令行调用与 Python 模块调用的完整示例。 运行结束后，每个样本对会得到九类亲缘关系的预测类别与概率，并可选导出 IBD 片段；输出格式与字段说明详见 输出"
  },
  {
    "title": "开源许可",
    "pageTitle": "概览",
    "url": "index.html#license",
    "text": "RISE 代码采用 MIT 许可证发布；使用和再分发代码时请保留版权与许可声明。模型权重随代码一同提供，同样适用该许可证。"
  },
  {
    "title": "联系方式",
    "pageTitle": "概览",
    "url": "index.html#contact",
    "text": "通讯作者：Haibo Luo、Feng Song 电子邮件：191732271@qq.com GitHub 仓库主页：https://github.com/3JinDi/RISE-python 问题与缺陷反馈（Issues）：https://github.com/3JinDi/RISE-python/issues"
  },
  {
    "title": "安装",
    "pageTitle": "安装",
    "url": "Install.html#install",
    "text": "以下安装步骤面向 Linux 环境（bash 终端）。推荐通过 pip 从 GitHub 仓库安装：https://github.com/3JinDi/RISE-python。"
  },
  {
    "title": "运行环境",
    "pageTitle": "安装",
    "url": "Install.html#environment",
    "text": "所需安装包如下（CUDA、PyTorch 环境按 mamba 的兼容要求配置）： 安装包说明 mambaCUDA 加速（可选）；环境要求与版本匹配见官网说明 numpy数值数组计算 h5pyHDF5 输入读取 tqdm进度显示 einops张量操作 pip install numpy h5py tqdm einops"
  },
  {
    "title": "安装步骤",
    "pageTitle": "安装",
    "url": "Install.html#basic-install",
    "text": "任选以下一种方式安装 RISE： 方式一：pip 直接从 GitHub 安装（推荐）： pip install \"git+https://github.com/3JinDi/RISE-python.git\" 方式二：克隆仓库并安装： git clone https://github.com/3JinDi/RISE-python.git cd RISE-python pip install ."
  },
  {
    "title": "数据预处理",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#input-preparation",
    "text": "数据预处理将填充后的 VCF 转换为推理所需的 22 个 HDF5 文件（chromosome_1.h5 至 chromosome_22.h5）。"
  },
  {
    "title": "推理数据",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#vcf-requirements",
    "text": "RISE 优先使用 VCF 中的三个基因型概率 GP 字段，建议使用 GLIMPSE2 按官方教程说明逐条染色体对低覆盖数据进行填充。VCF 只有二倍体 GT 字段时也可以直接转换，程序会把识别的二倍体 GT 转为独热概率并打印提示；硬基因型不含位点不确定性信息，在低覆盖数据上的分类性能会相应下降。未识别的 GT 写法和缺失子字段统一编码为 [1/3, 1/3, 1/3] 并保留在数据中。GP 必须恰好包含 3 个有限非负数值，程序不会把 GP 重新归一化为和等于 1。 古代 DNA 数据建议下采样至 1240K SNP 集，芯片数据可直接使用面板全部位点。模型按遗传距离自适应分箱，不同 SNP 密度的输入无需手动匹配位点密度；转换与判级均不做 MAF、HWE 或样本缺失率过滤，位点不确定性完整交给模型使用。 转换器要求输入已是双等位 SNP、REF 与 ALT 均为单个碱基，且每条染色体内物理坐标不重复；若输入包含多等位位点、indel 或非单碱基等位基因、重复物理坐标，或畸形 GP，会在读完文件后抛出 ValueError 拒绝整个文件。请在转换前用以下命令完成过滤与去重： bcftools view -m2 -M2 -v snps input.vcf.gz -Ou | bcftools norm -d exact -Oz -o clean.biallelic.vcf.gz bcftools index -f -t clean.biallelic.vcf.gz 默认转换要求输入 VCF 在 1–22 号每条染色体上都有可用位点，缺任何一条都会抛出 ValueError。转换参数 --vcf 只接收单个 VCF 文件路径而不接收目录。当上游填充输出按染色体分开的 VCF 时，先合并成一个多位点文件再转换： # 当输入是按染色体分开的 VCF 时，先合并为同一个多位点 VCF（同一批样本按染色体拼接用 concat） ls chr*.vcf.gz | sort -V > vcf_list.txt bcftools concat -f vcf_list.txt -Oz -o merged22.vcf.gz bcftools index -t -f merged22.vcf.gz"
  },
  {
    "title": "遗传图谱准备",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#genetic-map-requirements",
    "text": "图谱下载链接：遗传图谱下载链接；本方法使用 GRCh37 版本的遗传图谱。"
  },
  {
    "title": "运行",
    "pageTitle": "运行",
    "url": "Run.html#run",
    "text": ""
  },
  {
    "title": "数据转换",
    "pageTitle": "运行",
    "url": "Run.html#conversion-command",
    "text": "将 VCF 与遗传图谱转换为 HDF5 输入目录（生成 22 个染色体文件）： rise-prepare convert --vcf clean.merged22.vcf.gz --map genetic_map_3col.txt --out my_data 参数必填说明 --vcf PATH是输入 VCF 文件路径（支持 .vcf 或 .vcf.gz） --map PATH是遗传图谱文件路径（三列 chr pos cM 或带 pos chr cM 表头） --out DIR是输出 HDF5 目录"
  },
  {
    "title": "预训练权重",
    "pageTitle": "运行",
    "url": "Run.html#pre-trained-weights",
    "text": "import torch; model.load_state_dict(torch.load(\"RISE.pth\", map_location=\"cpu\", weights_only=True)) # 加载权重（默认使用包内 RISE.pth） import hashlib; print(hashlib.sha256(open(\"RISE.pth\", \"rb\").read()).hexdigest()) # 权重校验，期望 SHA-256: e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52"
  },
  {
    "title": "运行推理",
    "pageTitle": "运行",
    "url": "Run.html#bash-run",
    "text": "rise-infer --data my_data --all 参数默认值说明 --data DIR./my_dataHDF5 输入目录（包含 22 个染色体文件） --weights PATH包内内置 RISE.pth模型权重文件路径（默认自动加载内置权重） --all--all预测全部样本的两两组合（默认且必填方式）；与 --pair A B（指定单个样本对）、--pairs FILE（样本对列表文件，每行两个样本名）互斥，三者三选一 --out PATHpredictions.csv分类结果 CSV 输出路径 --deviceauto计算设备（auto、cpu 或 cuda） --batch-size N1每次推理的样本对数量 --dense-out DIR./ibd_statesIBD 片段输出目录（传 \"\" 关闭 IBD 片段导出，只生成分类结果）"
  },
  {
    "title": "Python 调用",
    "pageTitle": "运行",
    "url": "Run.html#python-run",
    "text": "pip 安装后，也可以在自己的 Python 代码中直接构建并加载模型，权重随包内置： from pathlib import Path import torch import rise_ibd from rise_ibd import create_ibs_mamba_model model = create_ibs_mamba_model() weights_path = Path(rise_ibd.__file__).resolve().parent / \"weights\" / \"RISE.pth\" model.load_state_dict(torch.load(weights_path, map_location=\"cpu\", weights_only=True)) model.eval()"
  },
  {
    "title": "输出",
    "pageTitle": "输出",
    "url": "Output.html#output",
    "text": "RISE 的输出包括九类亲缘关系分类结果和可选的 IBD 片段。分类结果写出为 CSV 文件，IBD 片段通过 --dense-out 参数导出。"
  },
  {
    "title": "IBD 片段",
    "pageTitle": "输出",
    "url": "Output.html#ibd-output",
    "text": "通过 --dense-out DIR 指定 IBD 片段的输出目录（默认导出；传入 \"\" 时关闭导出，只生成分类结果）。 导出的 IBD 片段按样本对记录片段区间与共享状态，包含以下信息： 样本对与染色体：两个体样本名及所在染色体编号（1–22）。 片段位置与长度：片段起止物理坐标（bp）和遗传坐标（cM），以及遗传长度（cM）。 片段类型：IBD1 或 IBD2。"
  },
  {
    "title": "分类结果",
    "pageTitle": "输出",
    "url": "Output.html#classification-output",
    "text": "推理程序默认把分类结果写入当前目录下的 predictions.csv（可通过 --out 修改路径）。 sample1,sample2,pred_class,pred_label,p_unrelated,p_PO,p_FS,p_2nd,p_3rd,p_4th,p_5th,p_6th,p_7th 列名含义 sample1、sample2该样本对两个个体的名称 pred_class预测类别编号，整数 0–8（取概率最大者） pred_label预测类别标签字符串（如 PO、unrelated 等，见下表） p_unrelated 至 p_7th九个类别的 softmax 概率，按 0–8 顺序排列，写出时四舍五入保留 4 位小数 类别编号与标签字符串严格对应如下： 编号标签与概率列名中文含义理论亲缘系数 θ（参考） 0unrelated / p_unrelated无亲缘关系0 1PO / p_PO亲子0.25 2FS / p_FS全同胞0.25 32nd / p_2nd二级亲属0.125 43rd / p_3rd三级亲属0.0625 54th / p_4th四级亲属0.03125 65th / p_5th五级亲属0.015625 76th / p_6th六级亲属0.0078125 87th / p_7th七级亲属0.00390625"
  },
  {
    "title": "实验室简介与联系方式",
    "pageTitle": "实验室简介与联系方式",
    "url": "Lab.html#lab",
    "text": ""
  },
  {
    "title": "单位信息",
    "pageTitle": "实验室简介与联系方式",
    "url": "Lab.html#about-lab",
    "text": "所属单位与地址Department of Forensic Genetics, West China School of Basic Medical Sciences & Forensic Medicine, Sichuan University, Chengdu, 610041 Sichuan, PR China 通讯作者Haibo Luo、Feng Song"
  }
];
