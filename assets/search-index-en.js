window.RISE_SEARCH_INDEX = [
  {
    "title": "Overview",
    "pageTitle": "Overview",
    "url": "index.html#overview",
    "text": "RISE (Relatedness Inference through Sequence Encoding) is a deep-learning framework that infers relatedness directly from genotype probabilities (GPs). It jointly predicts nine relationship grades—unrelated, parent–offspring, full siblings, and second- through seventh-degree relatives—and outputs classification results together with optional IBD segments. ItemDetails Code repositoryhttps://github.com/3JinDi/RISE-python, release v0.1.1 Pre-trained weightsBundled weight RISE.pth in state_dict format, loaded automatically after installation, with SHA-256 e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52"
  },
  {
    "title": "Scope",
    "pageTitle": "Overview",
    "url": "index.html#scope",
    "text": "This method is intended for users working with low-coverage whole-genome sequencing data (including genotype probabilities obtained with GLIMPSE2 imputation) as well as high-density SNP array data. For whole-genome sequencing, extracting the 1240K SNP site set is recommended so the input site composition matches model training and computational cost is reduced; the model itself bins adaptively by marker density and does not randomly subsample sites. For high-density SNP arrays, supplying all sites of the panel is sufficient. MAF (minor allele frequency) filtering is neither required nor recommended, and the converter itself applies no MAF, missingness, or Hardy–Weinberg equilibrium filters. Skipping these population-genetic filters does not mean ignoring input format quality: multiallelic sites, insertions or deletions, duplicate physical positions, or malformed genotype probabilities cause the file to be rejected and should be cleaned beforehand. Haplotype phasing is not required; unphased genotype probabilities (GP) are sufficient, and the GP values themselves must be well formed (the converter does not rescale probabilities whose sum differs from 1). VCFs containing only GT can also be converted, with recognized diploid GT calls turned into one-hot probabilities, but hard calls discard site uncertainty and are not recommended for low-coverage or high-error data. Only autosomes 1–22 are processed (X, Y, and MT are skipped), and full inference requires all 22 chromosome HDF5 files to be present in the input directory (output converted for only a subset of chromosomes is for debugging only). Regarding data-quality limits, 0.5× sequencing coverage still gives relatively stable predictions after imputation, whereas at 0.1× coverage predictions approach the majority-class baseline and should not be interpreted as conclusive; performance is robust at 0.5%–2% genotyping error rates and degrades at 5%. Changing the --batch-size parameter generally does not change prediction conclusions: it only affects how many sample pairs are computed at once and how much memory is used, with at most negligible floating-point rounding differences and no change to binning or input sites."
  },
  {
    "title": "Usage",
    "pageTitle": "Overview",
    "url": "index.html#usage",
    "text": "You can run RISE using Python functions imported from the package. The three chapters below cover data preprocessing, installation, and running the model: Data Preprocessing: covers converting prepared data into the HDF5 input format read by the model. Input data should be prepared on human reference genome build GRCh37, with all SNP positions corresponding to this reference build. For users starting from low-coverage sequencing reads or published BAM files, we recommend generating GPs through the imputation workflow used in our benchmarks (GLIMPSE2 with the 1000 Genomes Project Phase 3 reference panel); performance with other imputation methods or reference panels has not yet been systematically evaluated. Install: environment setup on Linux with Conda, matching PyTorch to your CUDA version, and core dependency installation, with both pip installation from GitHub and source-clone options. It also covers mamba-ssm extension installation and common build issues, plus GPU memory guidelines and a model smoke test to verify the setup. Run: explains how pre-trained weights are loaded and how to run predictions using a pair-list file, a single pair, or all pairwise combinations. It covers flags for device, batch size, output paths, and IBD segment export, with complete examples for both the command line and Python calls. Each run produces nine-grade relatedness classifications and probabilities per sample pair, with optional IBD segment export; output formats and fields are described in Output"
  },
  {
    "title": "License",
    "pageTitle": "Overview",
    "url": "index.html#license",
    "text": "RISE is released under the MIT License; please retain the copyright and license notice when using or redistributing the code. Model weights are distributed together with the code under the same license."
  },
  {
    "title": "Contact",
    "pageTitle": "Overview",
    "url": "index.html#contact",
    "text": "Corresponding authors: Haibo Luo, Feng Song Email: 191732271@qq.com GitHub repository: https://github.com/3JinDi/RISE-python Bug reports and questions (Issues): https://github.com/3JinDi/RISE-python/issues"
  },
  {
    "title": "Install",
    "pageTitle": "Install",
    "url": "Install.html#install",
    "text": "The steps below target Linux (bash shell). We recommend installing from the GitHub repository with pip: https://github.com/3JinDi/RISE-python."
  },
  {
    "title": "Environment",
    "pageTitle": "Install",
    "url": "Install.html#environment",
    "text": "Required packages (configure CUDA and PyTorch according to the compatibility requirements of mamba): PackageDescription mambaOptional CUDA acceleration; environment and version compatibility see the official site numpyNumerical array computation h5pyHDF5 input reading tqdmProgress display einopsTensor manipulation pip install numpy h5py tqdm einops"
  },
  {
    "title": "Installation",
    "pageTitle": "Install",
    "url": "Install.html#basic-install",
    "text": "Install RISE in either of the following ways: Option 1: install with pip from GitHub (recommended): pip install \"git+https://github.com/3JinDi/RISE-python.git\" Option 2: clone the repository and install: git clone https://github.com/3JinDi/RISE-python.git cd RISE-python pip install ."
  },
  {
    "title": "Data Preprocessing",
    "pageTitle": "Data Preprocessing",
    "url": "Input_Preparation.html#input-preparation",
    "text": "Data preprocessing converts imputed VCF files into the 22 HDF5 files required for inference (chromosome_1.h5 to chromosome_22.h5)."
  },
  {
    "title": "Inference data",
    "pageTitle": "Data Preprocessing",
    "url": "Input_Preparation.html#vcf-requirements",
    "text": "RISE prefers the three genotype probability values in the VCF GP field. For low-coverage data, impute each chromosome separately with GLIMPSE2 following the official tutorial. A VCF containing only diploid GT fields can also be converted: recognized diploid GT calls become one-hot probabilities and the script prints a notice. Hard calls do not carry per-site uncertainty, so classification performance on low-coverage data decreases accordingly. Unrecognized GT strings and missing subfields are encoded as [1/3, 1/3, 1/3] and kept in the data. Each GP value must contain three finite non-negative numbers, and the converter does not renormalize GP sums to 1. For ancient DNA, downsampling to the 1240K SNP set is recommended; for SNP arrays, all array sites can be used directly. Adaptive binning maps different SNP densities onto the genetic distance scale, so users do not need to match marker density beforehand. Neither conversion nor classification filters by MAF, HWE, or sample missingness, leaving site uncertainty intact for the model. The converter requires input sites to already be biallelic SNPs with single-base REF and ALT alleles and unique physical positions within each chromosome. Multiallelic sites, indels or non-single-base alleles, duplicate physical positions, or malformed GP values cause the script to raise ValueError and reject the entire file after reading it. Clean and deduplicate input before conversion with commands such as: bcftools view -m2 -M2 -v snps input.vcf.gz -Ou | bcftools norm -d exact -Oz -o clean.biallelic.vcf.gz bcftools index -f -t clean.biallelic.vcf.gz Default conversion also requires usable sites on every autosome from 1 to 22; if any chromosome is missing, it raises ValueError. The --vcf flag accepts a single VCF file path rather than a directory. If your imputation pipeline produces one VCF per chromosome, concatenate them into one multi-chromosome file first: # If input VCFs are split by chromosome, concatenate them into one multi-chromosome VCF first ls chr*.vcf.gz | sort -V > vcf_list.txt bcftools concat -f vcf_list.txt -Oz -o merged22.vcf.gz bcftools index -t -f merged22.vcf.gz"
  },
  {
    "title": "Genetic map preparation",
    "pageTitle": "Data Preprocessing",
    "url": "Input_Preparation.html#genetic-map-requirements",
    "text": "Download link: Genetic map download; this method uses GRCh37 genetic maps."
  },
  {
    "title": "Run",
    "pageTitle": "Run",
    "url": "Run.html#run",
    "text": ""
  },
  {
    "title": "Data Conversion",
    "pageTitle": "Run",
    "url": "Run.html#conversion-command",
    "text": "Convert VCF and genetic map into the HDF5 input directory (22 chromosome files): rise-prepare convert --vcf clean.merged22.vcf.gz --map genetic_map_3col.txt --out my_data FlagRequiredDescription --vcf PATHYesInput VCF path (.vcf or .vcf.gz) --map PATHYesGenetic map path (three-column chr pos cM or pos chr cM with header) --out DIRYesOutput HDF5 directory"
  },
  {
    "title": "Pre-trained Weights",
    "pageTitle": "Run",
    "url": "Run.html#pre-trained-weights",
    "text": "import torch; model.load_state_dict(torch.load(\"RISE.pth\", map_location=\"cpu\", weights_only=True)) # load weights (bundled RISE.pth by default) import hashlib; print(hashlib.sha256(open(\"RISE.pth\", \"rb\").read()).hexdigest()) # verify weights, expected SHA-256: e167231e768745db18c457a7f213a5b6b1dc8669ef7830c6bd819fceb3799a52"
  },
  {
    "title": "Run Inference",
    "pageTitle": "Run",
    "url": "Run.html#bash-run",
    "text": "rise-infer --data my_data --all FlagDefaultDescription --data DIR./my_dataHDF5 input directory (containing all 22 chromosome files) --weights PATHBundled RISE.pthModel weights file path (bundled weights loaded automatically by default) --all--allPredict all pairwise sample combinations (default and required mode); mutually exclusive with --pair A B (single pair) and --pairs FILE (pair-list file, two sample names per line)—choose exactly one of the three --out PATHpredictions.csvOutput CSV path for classification results --deviceautoCompute device (auto, cpu, or cuda) --batch-size N1Number of sample pairs per inference batch --dense-out DIR./ibd_statesOutput directory for IBD segments (pass \"\" to disable IBD segment export and write only classification results)"
  },
  {
    "title": "Running via Python",
    "pageTitle": "Run",
    "url": "Run.html#python-run",
    "text": "After pip installation, you can also construct and load the model directly in your own Python code; weights are bundled with the package: from pathlib import Path import torch import rise_ibd from rise_ibd import create_ibs_mamba_model model = create_ibs_mamba_model() weights_path = Path(rise_ibd.__file__).resolve().parent / \"weights\" / \"RISE.pth\" model.load_state_dict(torch.load(weights_path, map_location=\"cpu\", weights_only=True)) model.eval()"
  },
  {
    "title": "Output",
    "pageTitle": "Output",
    "url": "Output.html#output",
    "text": "RISE produces nine-grade relatedness classification results and optional IBD segments. Classification results are written to a CSV file, and IBD segments are exported via the --dense-out option."
  },
  {
    "title": "IBD Segments",
    "pageTitle": "Output",
    "url": "Output.html#ibd-output",
    "text": "Use --dense-out DIR to specify the output directory for IBD segments (enabled by default; pass \"\" to disable segment export and write only classification results). Exported IBD segments record segment intervals and sharing states per sample pair, including: Sample pair and chromosome: the two sample IDs and chromosome number (1–22). Position and length: start and end physical positions (bp), genetic positions (cM), and genetic length (cM) of the segment. Segment type: IBD1 or IBD2."
  },
  {
    "title": "Classification Results",
    "pageTitle": "Output",
    "url": "Output.html#classification-output",
    "text": "By default, classification results are written to predictions.csv in the current directory (change the path with --out). sample1,sample2,pred_class,pred_label,p_unrelated,p_PO,p_FS,p_2nd,p_3rd,p_4th,p_5th,p_6th,p_7th ColumnMeaning sample1, sample2Sample IDs of the pair pred_classPredicted class index, integer 0–8 (argmax of probabilities) pred_labelPredicted label string (such as PO or unrelated; see table below) p_unrelated … p_7thSoftmax probabilities for the nine classes in order 0–8, rounded to 4 decimal places when written Exact mapping between class indices and label strings: Class IDLabel / probability columnMeaningExpected kinship θ (reference) 0unrelated / p_unrelatedUnrelated0 1PO / p_POParent–offspring0.25 2FS / p_FSFull siblings0.25 32nd / p_2nd2nd-degree relatives0.125 43rd / p_3rd3rd-degree relatives0.0625 54th / p_4th4th-degree relatives0.03125 65th / p_5th5th-degree relatives0.015625 76th / p_6th6th-degree relatives0.0078125 87th / p_7th7th-degree relatives0.00390625"
  },
  {
    "title": "About the Lab",
    "pageTitle": "About the Lab",
    "url": "Lab.html#lab",
    "text": ""
  },
  {
    "title": "Affiliation",
    "pageTitle": "About the Lab",
    "url": "Lab.html#about-lab",
    "text": "Department and addressDepartment of Forensic Genetics, West China School of Basic Medical Sciences & Forensic Medicine, Sichuan University, Chengdu, 610041 Sichuan, PR China Corresponding authorsHaibo Luo, Feng Song"
  }
];
