window.RISE_SEARCH_INDEX = [
  {
    "title": "概览",
    "pageTitle": "概览",
    "url": "index.html#overview",
    "text": "RISE（Relatedness Inference through Sequence Encoding）是一个直接从基因型概率（GP）推断亲缘关系的深度学习框架。它联合预测九类亲缘关系等级——无亲缘关系、亲子、全同胞以及二级至七级亲属——同时生成多尺度 IBD 后验分布，用于支持下游片段分析与结果解读。此外，它在具有挑战性的数据上仍保持优异表现，包括来自古 DNA 和降解样本的基因型、低覆盖度测序经填充得到的基因型，以及基因分型错误率较高的数据集。 项目内容 代码仓库https://github.com/zzbonline2019/RISE，发布版本 v0.1.1 预训练权重随包内置权重 RISE.pth 为裸 state_dict 格式，安装后自动加载，SHA-256 为 7e7a7a54da54d465fa0f27ce66c3a2e2d82557618674caddf1871adf529a7cfd"
  },
  {
    "title": "适用范围",
    "pageTitle": "概览",
    "url": "index.html#scope",
    "text": "RISE 直接利用人类 22 条常染色体上未经定相的位点基因型概率 GP 推断样本对之间的亲缘关系，不需要单倍型定相、高置信度的二倍体基因型分型结果，也不需要预先检测 IBD 片段。它适用于考古学、古 DNA 研究和群体遗传学中的亲缘关系分析，也可为法医系谱推断提供侦查线索。建议结合数据质量和其他证据来理解模型的预测结果，而不要将其单独视为家系关系或个人身份的确定性证明。 在我们的基准测试中，RISE 在不同 SNP 面板和标记密度之间表现出稳定且一致的良好泛化能力。面对古 DNA 和降解样本得到的基因型、低覆盖测序经填充得到的基因型以及分型错误率较高的基因型等具有挑战性的输入，模型也能保持稳健表现。RISE 在不同人群背景间同样具有良好的泛化性：在模拟基准测试中覆盖千人基因组计划的五个超级人群 EUR、AFR、SAS、AMR 和 EAS 均表现良好，并在两个真实的古代欧洲数据集上完成了验证。"
  },
  {
    "title": "使用",
    "pageTitle": "概览",
    "url": "index.html#usage",
    "text": "可以使用从包中导入的 Python 函数来运行。数据预处理、安装与运行步骤分别见以下三个章节： 数据预处理：介绍如何将数据转换为模型读取的 HDF5 输入。用户输入数据应基于人类参考基因组版本 GRCh37 准备，所有 SNP 坐标均需对应这一参考版本；若从低覆盖测序读段或已发表的 BAM 文件出发，推荐采用基准测试中的填充流程生成 GP，即使用 GLIMPSE2 配合千人基因组计划 Phase 3 参考面板；其他填充方法或参考面板下的表现尚未经过系统评估。 安装：介绍 Linux 与 Conda 下的运行环境配置、PyTorch 与 CUDA 版本匹配以及核心依赖安装，提供从 GitHub 直接 pip 安装和克隆源码运行两种方式。章节还单独说明 mamba-ssm 扩展的安装与常见问题处理，并给出显存需求参考和安装后的模型自检方法。 运行：介绍预训练权重的加载方式，以及通过文件列表、指定单对或全部两两组合三种模式运行预测的方法。条目参数涵盖计算设备、批大小、输出路径与 IBD 后验导出开关，章节同时给出命令行调用与 Python 模块调用的完整示例。 运行结束后，每个样本对会得到九类亲缘关系的预测类别与概率，并可导出个体间 IBD 后验轨迹及由后验提取的片段；输出文件格式、字段含义和原始 logits 的获取方式详见 输出"
  },
  {
    "title": "训练说明",
    "pageTitle": "概览",
    "url": "index.html#training-guide",
    "text": "如果用户想要自己训练：请把自己的数据整理为按条件划分的 HDF5 来源目录、样本对列表与九类亲缘标签文件，如需开启区间监督再准备 IBD 区间标签。具体的 HDF5 规范、来源组织方式与标签文件生成代码见 数据预处理章节的训练数据部分。 如果用户想知道作者的训练数据如何准备：关于原始预训练模拟数据的构建流程、17 套数据版本构成以及整理后的模拟脚本下载，见 训练数据准备 章节。"
  },
  {
    "title": "安装",
    "pageTitle": "安装",
    "url": "Install.html#install",
    "text": "以下安装步骤面向 Linux 环境（bash 终端 + Conda）。推荐通过 pip 直接从 GitHub 安装代码仓库：https://github.com/zzbonline2019/RISE。安装完成后可在任意目录使用 rise-prepare、rise-infer、rise-train 命令；也可以选择克隆源码在仓库根目录直接运行。"
  },
  {
    "title": "运行环境",
    "pageTitle": "安装",
    "url": "Install.html#environment",
    "text": "下表为开发/训练时使用并已验证的软件版本（参考基准，并非严格的最低版本下限）。核心要求是 PyTorch 与 CUDA 可用，且 mamba-ssm 的版本与 PyTorch / CUDA 相匹配。 组件已验证参考版本要求与用途说明 Python3.12.13推荐 3.12（创建环境使用 python=3.12） PyTorch2.10.0+cu130requirements.txt 最低约束为 torch>=2.0 CUDA13.0GPU 推理/训练及编译 mamba 算子时需要与 PyTorch 匹配的 CUDA cuDNN9.15.1GPU 深度学习运行库 mamba-ssm2.3.1可选 CUDA 加速；训练推荐安装（requirements.txt 注释行给出 mamba-ssm>=2.0） causal-conv1d1.6.1Mamba 相关依赖，建议 causal-conv1d>=1.4.0 numpy2.4.3数值数组计算（最低约束 numpy>=1.24） h5py3.16.0HDF5 输入读取（最低约束 h5py>=3.8） tqdm4.67.3进度显示（最低约束 tqdm>=4.65） einops0.8.2mamba-ssm 的依赖包 预测代码本身直接依赖 torch、numpy、h5py、tqdm；训练额外建议使用 mamba-ssm（及配套的 causal-conv1d）。"
  },
  {
    "title": "显卡与显存要求",
    "pageTitle": "安装",
    "url": "Install.html#gpu-and-memory",
    "text": "RISE 的训练与推理资源基准测试在单张消费级显卡 NVIDIA RTX 5070 上完成，显卡显存 12 GB。实测资源占用如下： 场景峰值显存参考耗时 训练约 5.3 GiB约 383 秒 / 500 对 推理约 1.26 GiB约 0.14 秒 / 对（1240K 位点） 最低显存建议：推理不低于 2 GB（实测峰值 1.26 GiB）；训练不低于 8 GB（实测峰值 5.3 GiB，并为数据加载与显存碎片预留余量）。 无 GPU 时纯 CPU 推理在原理上可行（--device cpu 或由 auto 自动回退），但全染色体逐对计算会非常慢，不推荐用于正式批量分析。"
  },
  {
    "title": "安装步骤",
    "pageTitle": "安装",
    "url": "Install.html#basic-install",
    "text": "conda create -n rise python=3.12 conda activate rise # 安装 PyTorch（示例为 CUDA 13.0 构建，请按本机 CUDA 版本选择对应 index-url） pip install torch --index-url https://download.pytorch.org/whl/cu130 # 安装基础依赖 pip install numpy h5py tqdm einops 基础环境准备好后，任选以下一种方式获取并安装 RISE 代码： 方式一：pip 直接从 GitHub 安装（推荐）。前提：机器已安装 git（例如 conda install git 或用系统包管理器安装），并且仓库可公开访问（若仓库仍处于私有状态，则需在有访问权限的环境中改用 SSH 地址）： pip install \"git+https://github.com/zzbonline2019/RISE.git@v0.1.1\" 安装完成后即可在任何目录使用三个命令行入口：rise-prepare（数据转换）、rise-infer（亲缘推理）、rise-train（训练），也可以在 Python 中执行 from rise_ibd import create_ibs_mamba_model 导入模型。 方式二：克隆仓库并直接使用脚本（无需 pip 安装）。在仓库根目录执行兼容脚本： git clone https://github.com/zzbonline2019/RISE.git cd RISE pip install -r requirements.txt 方式二安装依赖后，在仓库根目录可使用 python inference/prepare_data.py、python inference/predict.py、python train/train.py（它们内部调用与包内完全相同的实现）。"
  },
  {
    "title": "mamba-ssm 扩展说明",
    "pageTitle": "安装",
    "url": "Install.html#mamba-extension",
    "text": "mamba-ssm 包含 CUDA 自定义算子，其预编译安装包与 PyTorch 版本、CUDA 版本、Python 版本和 CPU 架构严格绑定，是环境配置中最容易出问题的环节。 mamba 官方仓库（含安装说明）：https://github.com/state-spaces/mamba 官方安装教程（README 的安装一节）：https://github.com/state-spaces/mamba#installation causal-conv1d 官方仓库：https://github.com/Dao-AILab/causal-conv1d pip install packaging ninja # 源码编译时必需的构建依赖 pip install \"causal-conv1d>=1.4.0\" pip install mamba-ssm"
  },
  {
    "title": "常见安装问题",
    "pageTitle": "安装",
    "url": "Install.html#mamba-issues",
    "text": "找不到匹配的预编译包：pip install mamba-ssm 会自动回退到源码编译，此时本机需装有与 PyTorch 匹配的 CUDA 工具包，编译耗时较长（10 分钟以上属正常）。可加 --no-build-isolation 避免构建隔离环境与本机 torch 版本不一致： pip install mamba-ssm --no-build-isolation 版本匹配顺序：先安装 PyTorch，再安装 mamba-ssm；如果之后升级了 torch，需要重新安装 mamba-ssm 与 causal-conv1d。 验证 mamba 算子可用： python -c \"from mamba_ssm.ops.selective_scan_interface import selective_scan_fn; print('ok')\" 输出 ok 即表示加速算子导入成功。 实在安装不上时的回退机制：模型代码（包内 rise_ibd/model.py）内置了纯 PyTorch 逐步递推的回退实现。未安装 mamba-ssm 时模型仍能运行（包括推理），但速度显著较慢，仅建议用于小规模测试；正式训练强烈建议安装匹配的 mamba-ssm。"
  },
  {
    "title": "升级依赖",
    "pageTitle": "安装",
    "url": "Install.html#upgrading",
    "text": "升级核心依赖可使用： python -m pip install --upgrade -r requirements.txt 注意：若升级了 PyTorch 版本，请按上一节说明同步重装或升级 mamba-ssm 与 causal-conv1d。"
  },
  {
    "title": "安装自检",
    "pageTitle": "安装",
    "url": "Install.html#verification",
    "text": "运行模型冒烟测试（使用随机模拟输入，不需要任何数据文件或预训练权重）。pip 安装后可在任意目录执行；若仅克隆了源码未安装，可在仓库根目录用 PYTHONPATH=src python -m rise_ibd.model 执行： python -m rise_ibd.model 正常执行时会打印模型参数量与输出形状，默认模型实测输出如下： Model created successfully, total parameters: 4,928,301 Output logits shape: torch.Size([2, 9]) Grade head embedding shape: torch.Size([2, 64])"
  },
  {
    "title": "数据预处理",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#input-preparation",
    "text": "数据预处理把填充后的 VCF 转换为 RISE 判级与 IBD 轨迹推断所需的 22 个 HDF5 文件，适合使用 GLIMPSE2 填充结果的低覆盖全基因组测序用户以及高密度 SNP 芯片用户。"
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
    "text": "转换必须通过 --map 提供一个三列遗传图谱文件，格式为 chr pos cM（染色体、物理位置 bp、累积遗传距离 cM）。程序本身不附带默认遗传图；图谱坐标版本必须与 VCF 一致，RISE 基准使用 GRCh37 HapMap Phase II 图谱。有表头时按列名识别，无表头时严格按 chr pos cM 顺序解析。物理位置超出图谱范围的位点取最近端点值，写入 HDF5 时遗传距离会转为 Morgans。 NCBI 官方提供的 HapMap Phase II GRCh37 压缩包可直接下载，原始文件为四列格式 Chromosome Position(bp) Rate(cM/Mb) Map(cM)。下载解压后执行以下命令即可生成转换器直接读取的三列合并图谱文件： wget -O genetic_map_HapMapII_GRCh37.tar.gz https://ftp.ncbi.nlm.nih.gov/hapmap/recombination/2011-01_phaseII_B37/genetic_map_HapMapII_GRCh37.tar.gz tar -xzf genetic_map_HapMapII_GRCh37.tar.gz for c in $(seq 1 22); do awk -v c=\"$c\" 'NR > 1 && NF >= 4 { print c, $2, $4 }' \"genetic_map_GRCh37_chr${c}.txt\" done > genetic_map_hapmap2_3col.txt"
  },
  {
    "title": "标准转换命令",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#conversion-command",
    "text": "pip 安装后在任意目录执行转换（未 pip 安装时，在仓库根目录用 python inference/prepare_data.py convert ... 替代 rise-prepare convert ...）： rise-prepare convert --vcf clean.merged22.vcf.gz --map genetic_map_hapmap2_3col.txt --out my_data 参数必填说明 --vcf PATH是单个输入 VCF 文件路径，支持 .vcf 或 .vcf.gz --map PATH是三列遗传图谱文件路径 chr pos cM --out DIR是输出 HDF5 目录；生成 chromosome_1.h5 至 chromosome_22.h5 --chroms c1 c2 ...否只转换指定染色体，默认 1–22；也可按染色体分别转换到同一 --out 目录以生成全部 22 个文件，单独转换部分染色体的结果不能直接用于完整推理"
  },
  {
    "title": "训练数据",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#training-prep",
    "text": "如果你想用这套架构从头训练模型或在预训练模型基础上做微调，请把自己的数据整理为两部分输入：一组按数据来源划分的 HDF5 目录，以及对应的样本对与亲缘标签文件。你只需要知道每个个体的样本 ID、它属于哪个九类亲缘类别 0–8，以及你希望它参加哪几种数据版本。"
  },
  {
    "title": "1. 把你的数据转换为 HDF5 来源目录",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#training-prep",
    "text": "每个数据来源目录存放同一批个体在同一种数据条件下的全部 22 条常染色体 HDF5 文件。请按本页「推理数据」相同的清洗规则和 rise-prepare convert 命令完成 VCF 到 HDF5 的转换，并额外确认以下三点： 22 个文件齐全且命名固定：目录内包含 chromosome_1.h5 至 chromosome_22.h5；若按染色体分批转换到同一输出目录，需确认 22 个文件全部生成。 跨染色体样本顺序一致：所有 22 个 HDF5 文件中的 sample_names 顺序必须完全相同，因为训练加载器按同一个行号去切所有染色体；不一致会读错个体。 坐标单位为 Morgans：HDF5 内 genetic_distances 为累积 Morgans；用本页标准转换命令生成时会自动完成 cM 到 Morgans 的换算，不要手动把 bp 写进该字段。 按你的数据条件把这些目录组织成“参考视图”和“学生视图”来源，并在 JSON 配置的 source_dirs 和 sources 中命名： 只有一套自有数据：用一个 HDF5 目录作为一个来源即可。 同一批个体有多种数据版本（例如高密度芯片数据为参考、低覆盖填充数据为学生）：分别放在不同目录并各取一个来源名，在 micro_batches 中用 teacher_sources 和 student_sources 指定哪些来源作参考、哪些作学生，pairing 可选按顺序配对 index 或独立随机配对 independent。 样本 ID 覆盖约束：训练一个视图时，样本对的两个个体从同一个来源目录读取。因此，凡是被配置为来源的数据目录，其 HDF5 中都必须包含 train_pairs 里出现的全部样本 ID；如果两个目录包含完全不相交的个体，不要放在同一个配置的多个来源里混训，可分阶段用续训方式依次训练。"
  },
  {
    "title": "2. 生成样本对和九类标签文件",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#training-prep",
    "text": "准备两份 NumPy 数组文件，并在 JSON 的 train_pairs 与 train_labels 中填写路径：样本对文件是形状为 [N, 2] 的字符串数组，标签文件是形状为 [N] 的整数数组，取值 0 至 8 且与样本对逐行对应。用下面几行代码即可生成： import numpy as np # pairs：样本 ID 组成的元组列表，ID 必须与 HDF5 中 sample_names 完全一致 # labels：与 pairs 逐行对应的九类标签整数（0=无关，1=PO，2=FS，3–8=二级至七级） pairs = [(\"SampleA\", \"SampleB\"), (\"SampleC\", \"SampleD\")] labels = [1, 3] np.save(\"train_pairs.npy\", np.array(pairs, dtype=str)) # 形状 [N, 2] np.save(\"train_labels.npy\", np.array(labels, dtype=np.int64)) # 形状 [N]"
  },
  {
    "title": "3. 可选的 IBD 区间真值标签",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#training-prep",
    "text": "如果你有自己的 IBD 区间真值并希望开启稠密 IBD 监督，再准备 IBD 标签 NPZ 并在 JSON 的 ibd_labels 中填写路径，文件包含以下五个键： 键名形状与类型含义 pair_keys[n_pairs] 字符串数组样本对键，格式为字典序排序后的“样本A|样本B” pairchr_offset整型数组，长度 22*n_pairs+1每对样本在 22 条染色体上的片段偏移索引 seg_start_m、seg_end_m[n_segments]，float32区间起止坐标，单位为 Morgans，不是 cM seg_state[n_segments]1 表示 IBD1，2 表示 IBD2 没有 IBD 区间真值时可以直接省略这一步：多数真实数据只有亲缘关系标签而没有逐段 IBD 区间。把 JSON 中的 ibd_lambda 和 aux_lambda 都设为 0.0，并将 ibd_labels 设为 \"\"，训练就只使用亲缘关系标签监督，完全不读取 IBD 区间文件。"
  },
  {
    "title": "4. 训练划分与启动",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#training-prep",
    "text": "训练默认按 val_frac 取 0.1，将样本对按九类标签分层随机划分为训练集和验证集，划分发生在扩展数据视图之前，因此同一对样本在不同数据版本下的视图不会同时落入训练集和验证集。请保证标签 0–8 的每个类别在你的 train_labels 中至少有一对样本以便分层抽样。如果不想自动留出，也可以通过 val_pairs_file 和 val_labels_file 指定独立的外部验证文件。 配置模板可直接参考仓库提供的 example_custom_config.json（双来源、关闭 IBD 标签损失的自定义示例）和 default_config.json（作者默认 17 来源配置）。修改好 JSON 中的路径与来源名后启动训练： rise-train --config your_config.json 作者原始模拟训练集的设计思路、各版本参数和可下载模拟脚本见 训练数据准备 章节；如果你想生成模拟数据来预训练模型，可按那一章的流程操作。"
  },
  {
    "title": "运行",
    "pageTitle": "运行",
    "url": "Run.html#run",
    "text": "本页说明如何使用 RISE 进行预测。pip 安装后可在任意目录直接使用 rise-infer；相对路径（如 ./my_data、./predictions.csv）相对于当前工作目录解析。未 pip 安装时，在仓库根目录可将 rise-infer 替换为 python inference/predict.py、rise-prepare 替换为 python inference/prepare_data.py。"
  },
  {
    "title": "预训练权重",
    "pageTitle": "运行",
    "url": "Run.html#pre-trained-weights",
    "text": "发布权重文件为 RISE.pth，随包内置在 rise_ibd/weights/RISE.pth（源码仓库路径：src/rise_ibd/weights/RISE.pth）。它是裸 state_dict 字典（参数名到张量的映射），以 strict=True、weights_only=True 加载。不指定 --weights 时，rise-infer 在任何目录下都会自动加载这份包内权重。 SHA-256 校验值：7e7a7a54da54d465fa0f27ce66c3a2e2d82557618674caddf1871adf529a7cfd。若不使用包内权重，可通过 --weights PATH 指定其他权重文件。 权重格式注意事项 rise-infer 不会自动解包训练脚本（train/train.py）保存的完整 checkpoint。如果你要加载自己训练得到的 checkpoint_best.pth.tar，请先用以下代码把其中的 model_state_dict 提取成裸 state_dict 文件，再通过 --weights 传入： import torch ckpt = torch.load('checkpoints/rise/checkpoint_best.pth.tar', map_location='cpu', weights_only=False) torch.save(ckpt['model_state_dict'], 'my_weights.pth') 随后使用 --weights my_weights.pth 指定该文件。另外，推理命令按默认结构参数（九类、特征通道宽 256 等）构建模型；若训练时修改了结构维度，需要同步调整模型构建参数才能加载。"
  },
  {
    "title": "命令行运行",
    "pageTitle": "运行",
    "url": "Run.html#bash-run",
    "text": "第 1 步：VCF 与遗传图谱转换为 HDF5（一次性转换） rise-prepare convert --vcf in.vcf.gz --map genetic_map.txt --out my_data 第 2 步：运行推理。--pair、--pairs、--all 三种指定样本对的方式互斥且必须三选一： # 方式 A：从文件读取多对样本 rise-infer --data my_data --pairs pairs.txt # 方式 B：指定单对样本 rise-infer --data my_data --pair SAMPLE_A SAMPLE_B # 方式 C：全部两两组合（不含自身配对） rise-infer --data my_data --all --out predictions.csv # 组合常用可选参数：增大 GPU 批大小、指定设备、导出逐 bin IBD 后验 rise-infer --data my_data --pairs pairs.txt --batch-size 8 --device cuda --dense-out ibd_post/ 完整参数表（参数名与默认值与推理模块一致）： 参数默认值说明 --data DIR./my_dataHDF5 目录（相对路径相对于当前工作目录解析） --weights PATH包内内置 RISE.pth模型权重文件，必须是裸 state_dict --pairs FILE（三选一，必填其一）样本对列表文件，每行两个样本名（空白或逗号分隔） --pair A B（三选一）只跑指定的单个样本对 --all（三选一）数据集内所有无序样本两两组合（共 n*(n-1)/2 对，无自身配对） --out PATHpredictions.csv输出分类结果 CSV 的路径 --deviceauto计算设备：auto（有 CUDA 用 CUDA，否则用 CPU）、cpu 或 cuda --batch-size N1每次前向推理的样本对数量（GPU 上可适当调大；注意参数名为连字符）。同一批内样本来自同一 HDF5 目录，各染色体位点数 L_c 相同 --dense-out DIR空字符串（默认关闭）逐 bin IBD 三态后验 NPZ 的导出目录；设置后按样本对逐个导出 NPZ 文件 推理会在开始前一次性检查所有请求样本名是否存在，缺失的名字合并报告在 ValueError 错误中。 程序运行期间打印进度信息（已完成对数与总对数），结束后打印结果 CSV 路径；如果设置了 --dense-out，还会打印后验导出目录。"
  },
  {
    "title": "Python 调用",
    "pageTitle": "运行",
    "url": "Run.html#python-run",
    "text": "pip 安装后，也可以在自己的 Python 代码中直接构建并加载模型，权重随包内置： from pathlib import Path import torch import rise_ibd from rise_ibd import create_ibs_mamba_model model = create_ibs_mamba_model() weights_path = Path(rise_ibd.__file__).resolve().parent / \"weights\" / \"RISE.pth\" model.load_state_dict(torch.load(weights_path, map_location=\"cpu\", weights_only=True)) model.eval()"
  },
  {
    "title": "批处理与内存占用",
    "pageTitle": "运行",
    "url": "Run.html#runtime-resources",
    "text": "使用 --all 时样本对数量按 n(n-1)/2 增长，例如 1,000 个样本会生成约 50 万对。程序会把全部结果行收集在内存中、最后一次性写出 CSV，超大群体请考虑分批拆分样本列表。GPU 显存充足时可调大 --batch-size；参考 12 GB 消费级显卡实测推理峰值显存约 1.26 GiB（小批量基准附近，增大批大小会相应增加占用）。"
  },
  {
    "title": "输出",
    "pageTitle": "输出",
    "url": "Output.html#output",
    "text": "RISE 的输出覆盖三类信息：IBD 片段及后验、九类亲缘关系分类结果，以及模型原始 logits 分数。其中分类 CSV 由 rise-infer（或兼容脚本）直接写出；IBD 后验由 --dense-out 导出为 NPZ；logits 可通过 Python 前向计算直接获取。"
  },
  {
    "title": "IBD 后验与片段",
    "pageTitle": "输出",
    "url": "Output.html#ibd-output",
    "text": "1. 逐 bin IBD 后验（命令行导出）：加上 --dense-out ibd_post/ 后，推理程序为每个样本对写出一个压缩 NPZ 文件，命名为 <样本1>__<样本2>.npz（中间是两个下划线），存放在指定目录中。 每个 NPZ 包含 1–22 号染色体的键（下表中 c 取 1–22）： 键名形状与单位含义 chr{c}_prob[N_c, 3]该染色体每个 bin 的三态后验，通道顺序为 [IBD0, IBD1, IBD2] chr{c}_bin_lo_morgan、chr{c}_bin_hi_morgan[N_c]，单位 Morgans每个 bin 的起点与终点累积遗传坐标 chr{c}_bin_lo_bp、chr{c}_bin_hi_bp[N_c]，单位 bp每个 bin 的起点与终点物理坐标；仅当 HDF5 中存在 positions 字段时才写入 这些 bin 是模型的 1 cM 原生尺度输出，相邻 bin 重叠 1 个位点；分箱宽度按当前染色体标记密度自适应计算（目标 1 cM，无法计算时回退宽度为 128 个位点）。读取示例： import numpy as np d = np.load(\"ibd_post/SAMPLE_A__SAMPLE_B.npz\") prob_chr1 = d[\"chr1_prob\"] # 三态后验: [P(IBD0), P(IBD1), P(IBD2)] lo_cM = d[\"chr1_bin_lo_morgan\"] * 100.0 # Morgans 转成 cM 便于阅读 hi_cM = d[\"chr1_bin_hi_morgan\"] * 100.0"
  },
  {
    "title": "从后验提取 IBD 片段",
    "pageTitle": "输出",
    "url": "Output.html#ibd-segments",
    "text": "推理程序导出的是逐 bin 后验 NPZ 文件。下面的后处理脚本按论文评测口径从后验提取片段：当共享概率 1 减去 IBD0 概率不低于 0.9 时判为共享，按 IBD1 与 IBD2 概率较大者确定片段状态，且只合并连续且状态相同的 bin，再按最小长度过滤。 import csv import os import numpy as np def extract_segments(prob, lo_m, hi_m, threshold=0.9, min_cm=8.0): p_shared = 1.0 - prob[:, 0] state = prob[:, 1:].argmax(axis=1) + 1 called = p_shared >= threshold rows, i, n = [], 0, len(called) while i < n: if not called[i]: i += 1 continue j = i while j + 1 < n and called[j + 1] and state[j + 1] == state[i]: j += 1 start_cM, end_cM = float(lo_m[i]) * 100.0, float(hi_m[j]) * 100.0 length_cM = end_cM - start_cM if length_cM >= min_cm: rows.append((int(state[i]), start_cM, end_cM, length_cM, float(p_shared[i:j + 1].mean()))) i = j + 1 return rows npz_dir = \"ibd_post\" out_csv = \"ibd_segments.csv\" header = [\"sample1\", \"sample2\", \"ch\", \"state\", \"start_cM\", \"end_cM\", \"length_cM\", \"mean_prob\"] with open(out_csv, \"w\", newline=\"\", encoding=\"utf-8\") as f: writer = csv.writer(f) writer.writerow(header) for fn in sorted(os.listdir(npz_dir)): if not fn.endswith(\".npz\"): continue s1, s2 = fn[:-4].split(\"__\", 1) with np.load(os.path.join(npz_dir, fn)) as z: for c in range(1, 23): for st, a, b, L, mp in extract_segments( z[f\"chr{c}_prob\"], z[f\"chr{c}_bin_lo_morgan\"], z[f\"chr{c}_bin_hi_morgan\"], threshold=0.9, min_cm=8.0, ): label = \"IBD1\" if st == 1 else \"IBD2\" writer.writerow([s1, s2, c, label, f\"{a:.4f}\", f\"{b:.4f}\", f\"{L:.4f}\", f\"{mp:.4f}\"]) 口径说明 示例脚本默认阈值 0.9 和最小长度 8 cM 与论文的片段评测口径一致；在论文该口径下，0.5%–5% 分型错误率的片段精确率保持在 0.99 以上，并建议实际使用大于 8 cM 的片段。若自行调低阈值或把不同 IBD 状态合并，结果精确率不再对应上述数值。相邻 bin 共享一个位点，边界重叠可按需在后处理中合并或修剪。"
  },
  {
    "title": "分类结果（CSV 文件）",
    "pageTitle": "输出",
    "url": "Output.html#classification-output",
    "text": "推理程序默认把分类结果写入当前目录下的 predictions.csv（可通过 --out 修改路径）。文件为 UTF-8 编码的 CSV，每个样本对一行，包含 13 列： sample1,sample2,pred_class,pred_label,p_unrelated,p_PO,p_FS,p_2nd,p_3rd,p_4th,p_5th,p_6th,p_7th 列名含义 sample1、sample2该样本对两个个体的名称 pred_class预测类别编号，整数 0–8（取概率最大者） pred_label预测类别标签字符串（如 PO、unrelated 等，见下表） p_unrelated 至 p_7th九个类别的 softmax 概率，按 0–8 顺序排列，写出时四舍五入保留 4 位小数 类别编号与标签字符串严格对应如下： 编号标签与概率列名中文含义理论亲缘系数 θ（参考） 0unrelated / p_unrelated无亲缘关系0 1PO / p_PO亲子0.25 2FS / p_FS全同胞0.25 32nd / p_2nd二级亲属0.125 43rd / p_3rd三级亲属0.0625 54th / p_4th四级亲属0.03125 65th / p_5th五级亲属0.015625 76th / p_6th六级亲属0.0078125 87th / p_7th七级亲属0.00390625 注意：亲子（类别 1）与全同胞（类别 2）是两个独立输出类别，尽管同属一级亲属；理论 θ 仅用于辅助理解等级含义。由于概率列保留 4 位小数，极端情况下行内概率相加可能与 1 有微小尾差。"
  },
  {
    "title": "原始 logits 分数",
    "pageTitle": "输出",
    "url": "Output.html#logits-output",
    "text": "模型前向返回的第一个值就是原始 logits（softmax 之前的分数），形状为 [B, 9]，其中 B 为批内样本对数。CSV 中的九个概率列正是由 torch.softmax(logits.float(), dim=-1) 计算后再保留 4 位小数得到的。 如何获取原始 logits 当前推理脚本默认只写出概率 CSV（以及可选的后验 NPZ），没有单独导出 logits 的命令行开关。如需未四舍五入的原始分数（用于自行校准阈值、温度缩放或复核概率），请使用下面的 Python 代码直接保存。 import numpy as np import torch # model：已加载预训练权重并处于评估模式的模型 # model_input：按模型输入规范准备好的一个批次数据 model.eval() with torch.no_grad(): logits = model(model_input)[0].float().cpu().numpy() # 形状 [B, 9] np.save(\"logits.npy\", logits) # 行顺序与输入样本对顺序一致 # 如需自行核对 softmax 概率与预测类别： probs = np.exp(logits - logits.max(axis=1, keepdims=True)) probs /= probs.sum(axis=1, keepdims=True) pred_class = probs.argmax(axis=1)"
  },
  {
    "title": "训练数据准备",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#training-data",
    "text": ""
  },
  {
    "title": "训练数据准备",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#training-data",
    "text": "本章介绍作者用于原始预训练的模拟训练集是如何构建的、包含哪些数据版本，并提供整理后的模拟脚本供下载。如果你要用自己的实测数据训练或微调，请直接阅读 数据预处理章节中的训练数据小节。"
  },
  {
    "title": "1. 家系模拟与亲缘关系真值",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#pedigree-sim",
    "text": "使用 ped-sim v1.4.5，以千人基因组计划 1000G 中 CHB 与 CHS 亚群的 208 名汉族个体作为创始人池，构建五个结构相同的五代家系。每个家系随机抽取 14 名创始人，经模拟减数分裂产生 52 名后代，模拟时纳入性别特异重组图谱和交换干涉模型。 两两亲缘关系由模拟家系确定，共得到 6,630 对有亲缘样本对，覆盖亲子、全同胞以及二级至七级亲属共八种有亲缘关系。无关样本对通过配对来自不同家系的个体获得，并下采样至同样为 6,630 对，合计 13,260 对样本。在模型标签中，0 表示无亲缘关系，1 至 8 对应上述八种有亲缘关系。"
  },
  {
    "title": "2. 原始 1240K 数据与 SNP 位点增强",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#ori-and-rs",
    "text": "对每个模拟后代提取 1240K 面板覆盖的 1,100,820 个常染色体双等位 SNP，构成原始数据集 ori-1240k。此外从全基因组模拟基因型中随机重抽两套 SNP 集合 RS1 与 RS2，并分别生成错误增强版本。 数据集位点数量构建方式 ori-1240k1,100,820 个双等位 SNP提取 1240K 面板位置的双等位 SNP，不添加额外错误 RS1、RS2各 1,240,000 个 SNP按各染色体可用位点比例随机抽取，种子分别为 274 和 411 RS1-E5、RS2-E5位点同对应的 RS 集合引入 5% 单等位基因翻转错误，错误种子基数为 123 ori-1240k 的实际面板位点数与每套 RS 重抽的目标位点数是两个不同数值。pedigree_and_1240k.sh 在模拟时不添加额外错误或缺失，保留相位并使用种子 42；RS_augmentation.py 直接输出 HDF5 文件并拒绝覆盖已有文件。"
  },
  {
    "title": "3. 低覆盖测序模拟、处理与填充",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#lc-sim",
    "text": "使用 NGSNGS v0.9.2.2 模拟双端测序读段，将三种损伤条件与四个测序深度 0.1×、0.5×、1×、2× 组合，每个个体得到 12 套低覆盖数据集，随机种子为 42。 损伤条件片段长度参数损伤模型参数 现代 modern-l 150无 降解 A-ld norm,80,20，均值 80 bp、标准差 20 bpIllumina,0.01,0.52,0.42,0.0097 降解 B-ld norm,40,10，均值 40 bp、标准差 10 bpIllumina,0.024,0.36,0.68,0.0097 模拟读段先用 Trimmomatic v0.39 去除接头，再以 BWA-MEM v0.7.19 比对到 GRCh37 参考基因组并用 Picard MarkDuplicates 标记重复；随后去除 MAPQ 低于 20 的读段，用 bamUtil v1.0.14 的 trimBam 修剪末端 8 bp；接着由 ATLAS v2.0.0 以最大似然模式在 1240K 目标位点呼叫基因型并输出含 PL 似然的 VCF；最后用 GLIMPSE2 v2.0.0 基于 1000G Phase 3 参考面板和 GRCh37 遗传图谱完成分块填充与拼接合并，自动对齐染色体命名前缀后提取 1240K 位点。"
  },
  {
    "title": "4. 数据集汇总与脚本下载",
    "pageTitle": "训练数据准备",
    "url": "Training_Data.html#dataset-summary-and-code",
    "text": "每个模拟个体对应 17 套数据集，包括 ori-1240k 一套、RS 及其 E5 增强集合四套和 12 套低覆盖数据。用于 13,260 个样本对训练时，统一转换为模型输入所需的 HDF5 格式。 整理后脚本对应流程输入与主要输出 pedigree_and_1240k.sh家系模拟与 ori-1240k 提取读入家系定义、重组图谱、干涉参数与创始人 VCF，输出后代列表、后代 VCF 和 ori-1240k VCF RS_augmentation.pyRS1 与 RS2 位点重抽及 E5 增强读入全基因组 HDF5，直接输出四组按染色体存储的 HDF5 目录 low_coverage_simulation.sh低覆盖测序 reads 模拟读入后代 VCF、GRCh37 参考序列与质量分布文件，每个体输出 12 套双端 FASTQ low_coverage_process.sh序列处理与基因型似然估计完成去接头、比对、去重复、质量过滤、末端修剪与基因型呼叫，输出含似然的 VCF low_coverage_imputation.sh基因型填充与 1240K 位点提取读入似然 VCF、参考面板与遗传图谱，输出填充后的 1240K VCF run_all.sh顺序执行全部五步前置文件就绪后一键按顺序运行上述五个脚本 输入文件目录树、路径与线程数覆盖方法及运行命令见 脚本 README。 第 1 步到第 2 步之间的转换：第 1 步产出的 sim_sample_descendants.vcf.gz 已按双等位 SNP 过滤。用 rise-prepare convert 把它转换为 ./input/sim_sample_WG_h5 目录后，才能运行第 2 步的 RS_augmentation.py。 .def 家系数核对：第 1 步脚本会选中定义文件里所有第 2–5 代后代。作者方案中的 6,630 对有亲缘对来自 5 个家系；如果你的 def 文件定义了更多家系，请在后续生成配对时只抽取目标 5 个家系。 跑完脚本后的转换与训练配置：用 rise-prepare convert 将 ori-1240k 和 12 套 LC 的 VCF 分别转为 HDF5，与四组 RS HDF5 对应配置中的 source_dirs；样本对、九类标签以及可选 IBD 标签的文件格式与用户自训练完全相同，统一按 数据预处理中的训练数据小节 准备。 参数传递范围：run_all.sh 的位置参数只传给第 2 步的 Python 脚本；其余 shell 步骤通过环境变量 INPUT_DIR、OUTPUT_DIR 和 THREADS 控制。"
  },
  {
    "title": "注意事项 / FAQ",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#faq",
    "text": "本页汇总数据准备、模型运行和结果解读中的注意事项与常见问题。"
  },
  {
    "title": "全基因组测序数据要保留全部位点吗？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#wgs-1240k",
    "text": "建议选择 1240K SNP 位点集作为输入。模型推理本身不会随机删减位点（而是按标记密度自适应划分约 1 cM 的窗口），因此输入位点集合会直接影响计算量与分箱网格。提取到与训练和基准评测一致的 1240K 位点配置，既降低计算开销，也与模型训练时的数据分布保持一致。 抽取位点时请同步使用匹配坐标版本（推荐 GRCh37 HapMap Phase II）的遗传图谱，并确保只包含双等位 SNP。"
  },
  {
    "title": "什么样的芯片数据适合？需要 MAF 过滤吗？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#array-and-maf",
    "text": "RISE 适合高密度 SNP 芯片数据：对于高密度芯片，提供该面板的全部位点即可。论文除 1240K 外也测试了其他常见 SNP 面板的表现。 重要提示 无需也不建议做 MAF（次要等位基因频率）过滤。转换工具本身不会进行 MAF、缺失率或哈温平衡过滤；模型训练使用的就是未做 MAF 过滤的位点集合，低频位点同样携带亲缘关系信息。自行预先用 MAF 阈值删掉位点会偏离模型习惯的输入位点构成。 但请注意“不做质控不等于数据质量不重要”：多等位位点、插入缺失变异、重复物理坐标或畸形 GP 会导致整个文件报错被拒绝，请在转换前完成这些基础位点清洗。"
  },
  {
    "title": "自定义人群或面板需要迁移训练吗？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#transfer-learning",
    "text": "如果是自行开发的 SNP 面板或特殊人群数据，建议先在自己的数据上评估模型表现；如果不满足需求，可以使用自身数据对模型做迁移微调（pip 安装后训练命令为 rise-train，仓库内脚本为 train/train.py）。 配置方式：训练入口支持通过 --config your_config.json 覆盖内置默认配置，自定义数据来源 source_dirs、样本对 train_pairs、标签 train_labels、微批次配对方式 micro_batches 以及各损失项权重。优先级为：命令行参数高于 JSON 配置，JSON 配置高于内置默认值。 没有 IBD 区间标签时：如果你的训练数据没有区间真值标签，请在配置文件中关闭对应的稠密监督损失权重，避免程序把缺失标签误当成无共享片段。 微调权重初始化注意事项 1) 训练脚本默认从头随机初始化训练，不会自动加载预训练权重 RISE.pth；它的 --resume 参数只接受包含模型权重、优化器状态和训练轮数的完整训练 checkpoint，不能直接接收裸 state_dict 权重文件。若要从发布权重初始化做微调，需要在训练代码构建模型后手动调用 model.load_state_dict(...) 加载权重（若使用源码仓库，路径为 src/rise_ibd/weights/RISE.pth）。官方标准微调配置模板：见仓库现成的 example_custom_config.json（双来源、关闭 IBD 标签损失的自定义示例）与 default_config.json（默认多来源完整配置）2) 微调结束后，用推理命令预测前，请按 运行页的预训练权重说明 把 checkpoint 里的模型权重提取为裸 state_dict 文件。"
  },
  {
    "title": "需要定相吗？只有 GT 没有 GP 能跑吗？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#phasing-gt-gp",
    "text": "不需要定相（phasing），输入使用非定相的基因型概率 GP 即可。转换工具也允许只有 GT 的 VCF：它会将识别到的二倍体 GT（0/0、0/1 等）转成独热概率，并在终端打印提示。但硬判定转独热会丢失基因型不确定性，在低测序深度或高错误率数据上不推荐使用。未识别的 GT（如单倍体呼叫）会被编码为缺失概率 [1/3, 1/3, 1/3]。 另外提醒：转换器不会把和不为 1 的 GP 重新缩放到和为 1，请确保上游输出的 GP 本身合法。"
  },
  {
    "title": "支持哪些染色体？多低的深度还能用？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#chromosome-depth",
    "text": "转换工具只处理 1–22 号常染色体，会自动跳过 X、Y、MT 及超出范围的编号；推理程序则要求输入目录下 22 个 chromosome_1.h5 至 chromosome_22.h5 全部齐全。因此用 --chroms 只做部分染色体转换的输出仅供调试，不能直接拿去跑完整推理。 深度与错误率边界（基于论文评测）：0.5 倍测序深度经填充后仍有较稳定表现，0.1 倍极低深度下各方法均接近多数类基线，不建议据此下结论；分型错误率在 0.5%–2% 下表现稳健，达到 5% 时性能下降。"
  },
  {
    "title": "调整批大小参数会改变预测结果吗？",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#batch-size-effect",
    "text": "一般不会改变预测结论。批大小只影响每次同时计算多少对样本以及显存占用；在浮点并行计算下可能出现极微小的尾差，但不会改变模型分箱或输入位点。"
  },
  {
    "title": "常见报错排查",
    "pageTitle": "注意事项 / FAQ",
    "url": "FAQ.html#troubleshooting",
    "text": "现象与报错信息原因与解决办法 转换时报错并拒绝整个 VCF文件中可能含多等位位点、插入缺失变异、非单碱基等位基因、重复物理坐标或畸形 GP。先用 bcftools 等工具过滤去重后再转换 FileNotFoundError: HDF5 file not found--data 指向的目录不完整，缺少 1–22 号某些染色体 HDF5 文件，或当前工作目录不对 ValueError: Sample names not found in data样本对中的 ID 不在 HDF5 样本名列表中；报错括号里会列出全部缺失 ID，请核对大小写与前后缀 提示某一行不是恰好两个样本名样本对文件第 N 行不是恰好两个名字，常见原因是多写了一列标签；删掉多余列即可 load_state_dict 报缺少或多出权重键--weights 传入了带外层的完整训练 checkpoint，或权重来自非默认结构的模型。请提取裸 state_dict（见 运行页） 运行很慢，或 mamba 算子报 CUDA 错误很可能没有成功加载 mamba-ssm 加速（走了纯 PyTorch 回退），或 mamba 与 torch/CUDA 版本不匹配。运行 安装页自检 中的验证命令检查 更多联系方式与问题反馈渠道见 实验室简介与联系方式。"
  },
  {
    "title": "实验室简介与联系方式",
    "pageTitle": "实验室简介与联系方式",
    "url": "Lab.html#lab",
    "text": ""
  },
  {
    "title": "联系方式",
    "pageTitle": "实验室简介与联系方式",
    "url": "Lab.html#contact",
    "text": "如果您在使用 RISE 时遇到程序错误、对输入格式或参数有疑问，或有合作与数据使用方面的问题，欢迎通过以下方式联系我们。 GitHub 仓库主页：https://github.com/zzbonline2019/RISE 问题与缺陷反馈（Issues）：https://github.com/zzbonline2019/RISE/issues。提交问题时建议附上：数据类型（全基因组测序或芯片、SNP 面板）、Python、PyTorch 与 mamba-ssm 版本、完整报错日志以及运行的命令。"
  }
];
