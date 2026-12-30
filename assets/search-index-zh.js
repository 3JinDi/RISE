window.RISE_SEARCH_INDEX = [
  {
    "title": "概览",
    "pageTitle": "概览",
    "url": "index.html#overview",
    "text": "RISE（Relatedness Inference through Sequence Encoding）是一个直接从基因型概率（GP）推断亲缘关系的深度学习框架。它联合预测九类亲缘关系等级——无亲缘关系、亲子、全同胞以及二级至七级亲属——同时生成多尺度 IBD 后验分布，用于支持下游片段分析与结果解读。此外，它在具有挑战性的数据上仍保持优异表现，包括来自古 DNA 和降解样本的基因型、低覆盖度测序经填充得到的基因型，以及基因分型错误率较高的数据集。 项目内容 代码仓库https://github.com/3JinDi/RISE-python，发布版本 v0.1.1 预训练权重随包内置权重 RISE.pth 为裸 state_dict 格式，安装后自动加载，SHA-256 为 e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52"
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
    "text": "可以使用从包中导入的 Python 函数来运行。数据预处理、安装与运行步骤分别见以下三个章节： 数据预处理：介绍如何将数据转换为模型读取的 HDF5 输入。用户输入数据应基于人类参考基因组版本 GRCh37 准备，所有 SNP 坐标均需对应这一参考版本；若从低覆盖测序读段或已发表的 BAM 文件出发，推荐采用基准测试中的填充流程生成 GP，即使用 GLIMPSE2 配合千人基因组计划 Phase 3 参考面板；其他填充方法或参考面板下的表现尚未经过系统评估。 安装：介绍 Linux 与 Conda 下的运行环境配置、PyTorch 与 CUDA 版本匹配以及核心依赖安装，提供从 GitHub 直接 pip 安装和克隆源码运行两种方式。章节还单独说明 mamba-ssm 扩展的安装与常见问题处理，并给出显存需求参考和安装后的模型自检方法。 运行：介绍预训练权重的加载方式，以及通过文件列表、指定单对或全部两两组合三种模式运行预测的方法。条目参数涵盖计算设备、批大小、输出路径与 IBD 状态导出开关，章节同时给出命令行调用与 Python 模块调用的完整示例。 运行结束后，每个样本对会得到九类亲缘关系的预测类别与概率，并默认导出逐 bin IBD 状态 NPZ；输出文件的格式与字段含义详见 输出"
  },
  {
    "title": "安装",
    "pageTitle": "安装",
    "url": "Install.html#install",
    "text": "以下安装步骤面向 Linux 环境（bash 终端 + Conda）。推荐通过 pip 直接从 GitHub 安装代码仓库：https://github.com/3JinDi/RISE-python。安装完成后可在任意目录使用 rise-prepare、rise-infer 命令；也可以选择克隆源码在仓库根目录直接运行。"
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
    "text": "conda create -n rise python=3.12 conda activate rise # 安装 PyTorch（示例为 CUDA 13.0 构建，请按本机 CUDA 版本选择对应 index-url） pip install torch --index-url https://download.pytorch.org/whl/cu130 # 安装基础依赖 pip install numpy h5py tqdm einops 基础环境准备好后，任选以下一种方式获取并安装 RISE 代码： 方式一：pip 直接从 GitHub 安装（推荐）。前提：机器已安装 git（例如 conda install git 或用系统包管理器安装），并且仓库可公开访问（若仓库仍处于私有状态，则需在有访问权限的环境中改用 SSH 地址）： pip install \"git+https://github.com/3JinDi/RISE-python.git\" 安装完成后即可在任何目录使用两个命令行入口：rise-prepare（数据转换）、rise-infer（亲缘推理），也可以在 Python 中执行 from rise_ibd import create_ibs_mamba_model 导入模型。 方式二：克隆仓库并直接使用脚本（无需 pip 安装）。在仓库根目录执行兼容脚本： git clone https://github.com/3JinDi/RISE-python.git cd RISE-python pip install -r requirements.txt 方式二安装依赖后，在仓库根目录可使用 python inference/prepare_data.py、python inference/predict.py（它们内部调用与包内完全相同的实现）。"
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
    "text": "转换必须通过 --map 提供遗传图谱文件，格式为三列 chr pos cM（染色体编号、物理位置 bp、累积遗传距离 cM），1–22 号染色体均需包含。图谱坐标版本必须与 VCF 一致，程序本身不附带默认图谱。 官方提供的遗传图谱下载地址：https://github.com/odelaneau/shapeit4/tree/master/maps。其中 genetic_maps.b37.tar.gz 对应 GRCh37，genetic_maps.b38.tar.gz 对应 GRCh38。压缩包内是按染色体分开的 chr1.b37.gmap.gz 至 chr22.b37.gmap.gz 文件（以 b37 包为例），每个文件为 Tab 分隔文本，首行表头为 pos chr cM，列顺序为物理位置、染色体编号、遗传距离。 下面命令以 GRCh37 为例下载并解压压缩包，去掉各文件表头后把列顺序重排为 chr pos cM，合并输出一个转换器可直接读取的图谱文件 genetic_map_3col.txt： curl -L -o genetic_maps.b37.tar.gz https://github.com/odelaneau/shapeit4/raw/master/maps/genetic_maps.b37.tar.gz tar -xzf genetic_maps.b37.tar.gz for c in $(seq 1 22); do gzip -dc \"chr${c}.b37.gmap.gz\" | awk 'NR > 1 && NF == 3 { print $2, $1, $3 }' done > genetic_map_3col.txt 整理完成后通过 --map genetic_map_3col.txt 传入转换命令即可使用： rise-prepare convert --vcf clean.merged22.vcf.gz --map genetic_map_3col.txt --out my_data"
  },
  {
    "title": "标准转换命令",
    "pageTitle": "数据预处理",
    "url": "Input_Preparation.html#conversion-command",
    "text": "pip 安装后在任意目录执行转换（未 pip 安装时，在仓库根目录用 python inference/prepare_data.py convert ... 替代 rise-prepare convert ...）： rise-prepare convert --vcf clean.merged22.vcf.gz --map genetic_map_3col.txt --out my_data 参数必填说明 --vcf PATH是单个输入 VCF 文件路径，支持 .vcf 或 .vcf.gz --map PATH是三列遗传图谱文件路径 chr pos cM --out DIR是输出 HDF5 目录；生成 chromosome_1.h5 至 chromosome_22.h5 --chroms c1 c2 ...否只转换指定染色体，默认 1–22；也可按染色体分别转换到同一 --out 目录以生成全部 22 个文件，单独转换部分染色体的结果不能直接用于完整推理"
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
    "text": "发布权重文件为 RISE.pth，随包内置在 rise_ibd/weights/RISE.pth（源码仓库路径：src/rise_ibd/weights/RISE.pth）。它是裸 state_dict 字典（参数名到张量的映射），以 strict=True、weights_only=True 加载。不指定 --weights 时，rise-infer 在任何目录下都会自动加载这份包内权重。 SHA-256 校验值：e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52。若不使用包内权重，可通过 --weights PATH 指定其他权重文件。 权重格式注意事项 rise-infer 不会自动解包训练脚本（training/train.py，来自 RISE-experiments 仓库）保存的完整 checkpoint。如果你要加载自己训练得到的 checkpoint_best.pth.tar，请先用以下代码把其中的 model_state_dict 提取成裸 state_dict 文件，再通过 --weights 传入： import torch ckpt = torch.load('checkpoints/rise/checkpoint_best.pth.tar', map_location='cpu', weights_only=False) torch.save(ckpt['model_state_dict'], 'my_weights.pth') 随后使用 --weights my_weights.pth 指定该文件。另外，推理命令按默认结构参数（九类、特征通道宽 256 等）构建模型；若训练时修改了结构维度，需要同步调整模型构建参数才能加载。"
  },
  {
    "title": "命令行运行",
    "pageTitle": "运行",
    "url": "Run.html#bash-run",
    "text": "第 1 步：VCF 与遗传图谱转换为 HDF5（一次性转换） rise-prepare convert --vcf in.vcf.gz --map genetic_map.txt --out my_data 第 2 步：运行推理。--pair、--pairs、--all 三种指定样本对的方式互斥且必须三选一： # 方式 A：从文件读取多对样本 rise-infer --data my_data --pairs pairs.txt # 方式 B：指定单对样本 rise-infer --data my_data --pair SAMPLE_A SAMPLE_B # 方式 C：全部两两组合（不含自身配对） rise-infer --data my_data --all --out predictions.csv # 组合常用可选参数：增大 GPU 批大小、指定设备、指定 IBD 状态导出目录 rise-infer --data my_data --pairs pairs.txt --batch-size 8 --device cuda --dense-out ibd_states/ 完整参数表（参数名与默认值与推理模块一致）： 参数默认值说明 --data DIR./my_dataHDF5 目录（相对路径相对于当前工作目录解析） --weights PATH包内内置 RISE.pth模型权重文件，必须是裸 state_dict --pairs FILE（三选一，必填其一）样本对列表文件，每行两个样本名（空白或逗号分隔） --pair A B（三选一）只跑指定的单个样本对 --all（三选一）数据集内所有无序样本两两组合（共 n*(n-1)/2 对，无自身配对） --out PATHpredictions.csv输出分类结果 CSV 的路径 --deviceauto计算设备：auto（有 CUDA 用 CUDA，否则用 CPU）、cpu 或 cuda --batch-size N1每次前向推理的样本对数量（GPU 上可适当调大；注意参数名为连字符）。同一批内样本来自同一 HDF5 目录，各染色体位点数 L_c 相同 --dense-out DIRibd_states逐 bin IBD 状态 NPZ 的导出目录，按样本对导出 NPZ 文件；设为 \"\" 时关闭 NPZ 导出，只输出分类 CSV 推理会在开始前一次性检查所有请求样本名是否存在，缺失的名字合并报告在 ValueError 错误中。 程序运行期间打印进度信息（已完成对数与总对数），结束后打印结果 CSV 路径；启用 NPZ 导出时还会打印 IBD 状态导出目录。"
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
    "title": "逐 bin IBD 状态",
    "pageTitle": "输出",
    "url": "Output.html#ibd-output",
    "text": "RISE 的输出覆盖两类信息：逐 bin IBD 状态，以及九类亲缘关系分类结果。默认运行时两者同时生成：分类结果写出为 CSV 文件，IBD 状态以逐样本对 NPZ 形式导出。 推理默认把每个样本对的逐 bin IBD 状态写入目录 ibd_states（可通过 --dense-out DIR 修改目录；设为 \"\" 时关闭 NPZ 导出，只输出分类 CSV）。每个样本对对应一个压缩文件，命名为 <样本1>__<样本2>.npz。 每个 NPZ 包含 1–22 号染色体的键（下表中 c 取 1–22）： 键名形状与类型含义 chr{c}_result[N_c, 1]，int64每个 bin 对 [IBD0, IBD1, IBD2] 后验取 argmax 的状态：0 = IBD0（不共享），1 = IBD1（共享 1 条），2 = IBD2（共享 2 条） chr{c}_bin_lo_morgan、chr{c}_bin_hi_morgan[N_c]，单位 Morgans每个 bin 的起点与终点累积遗传坐标 chr{c}_bin_lo_bp、chr{c}_bin_hi_bp[N_c]，单位 bp每个 bin 的起点与终点物理坐标；当 HDF5 中存在 positions 字段时写入 bin 采用模型原生约 1 cM 尺度，相邻 bin 重叠 1 个位点。读取示例： import numpy as np d = np.load(\"ibd_states/SAMPLE_A__SAMPLE_B.npz\") res_chr1 = d[\"chr1_result\"] # [N_1, 1] int64：0=IBD0，1=IBD1，2=IBD2 lo_cM = d[\"chr1_bin_lo_morgan\"] * 100.0 # Morgans 转成 cM 便于阅读 hi_cM = d[\"chr1_bin_hi_morgan\"] * 100.0"
  },
  {
    "title": "分类结果",
    "pageTitle": "输出",
    "url": "Output.html#classification-output",
    "text": "推理程序默认把分类结果写入当前目录下的 predictions.csv（可通过 --out 修改路径）。 sample1,sample2,pred_class,pred_label,p_unrelated,p_PO,p_FS,p_2nd,p_3rd,p_4th,p_5th,p_6th,p_7th 列名含义 sample1、sample2该样本对两个个体的名称 pred_class预测类别编号，整数 0–8（取概率最大者） pred_label预测类别标签字符串（如 PO、unrelated 等，见下表） p_unrelated 至 p_7th九个类别的 softmax 概率，按 0–8 顺序排列，写出时四舍五入保留 4 位小数 类别编号与标签字符串严格对应如下： 编号标签与概率列名中文含义理论亲缘系数 θ（参考） 0unrelated / p_unrelated无亲缘关系0 1PO / p_PO亲子0.25 2FS / p_FS全同胞0.25 32nd / p_2nd二级亲属0.125 43rd / p_3rd三级亲属0.0625 54th / p_4th四级亲属0.03125 65th / p_5th五级亲属0.015625 76th / p_6th六级亲属0.0078125 87th / p_7th七级亲属0.00390625"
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
    "text": "如果是自行开发的 SNP 面板或特殊人群数据，建议先在自己的数据上评估模型表现；如果不满足需求，可以使用自身数据对模型做迁移微调（训练代码位于独立仓库 RISE-experiments，脚本入口为 training/train.py）。 配置方式：训练入口支持通过 --config your_config.json 覆盖内置默认配置，自定义数据来源 source_dirs、样本对 train_pairs、标签 train_labels、微批次配对方式 micro_batches 以及各损失项权重。优先级为：命令行参数高于 JSON 配置，JSON 配置高于内置默认值。 没有 IBD 区间标签时：如果你的训练数据没有区间真值标签，请在配置文件中关闭对应的稠密监督损失权重，避免程序把缺失标签误当成无共享片段。 微调权重初始化注意事项 1) 训练脚本默认从头随机初始化训练，不会自动加载预训练权重 RISE.pth；它的 --resume 参数只接受包含模型权重、优化器状态和训练轮数的完整训练 checkpoint，不能直接接收裸 state_dict 权重文件。若要从发布权重初始化做微调，需要在训练代码构建模型后手动调用 model.load_state_dict(...) 加载权重（推理包内置权重路径为 rise_ibd/weights/RISE.pth）。微调配置模板：见 RISE-experiments 仓库的 example_custom_config.json（双来源、关闭 IBD 标签损失的自定义示例）与 default_config.json（默认多来源完整配置）2) 微调结束后，用推理命令预测前，请按 运行页的预训练权重说明 把 checkpoint 里的模型权重提取为裸 state_dict 文件。"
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
    "text": "如果您在使用 RISE 时遇到程序错误、对输入格式或参数有疑问，或有合作与数据使用方面的问题，欢迎通过以下方式联系我们。 GitHub 仓库主页：https://github.com/3JinDi/RISE-python 问题与缺陷反馈（Issues）：https://github.com/3JinDi/RISE-python/issues。提交问题时建议附上：数据类型（全基因组测序或芯片、SNP 面板）、Python、PyTorch 与 mamba-ssm 版本、完整报错日志以及运行的命令。"
  }
];
