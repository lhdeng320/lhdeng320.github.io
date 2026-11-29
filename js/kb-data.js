window.LOVE_KB = {
 "title": "激光陀螺机抖控制的DDS锁相频率合成方法及其国产化设计",
 "docs": [
  {
   "id": "dds-laser-gyro-2024",
   "title": "激光陀螺机抖控制的DDS锁相频率合成方法及其国产化设计",
   "author": "王磊，许浩，邓力珲，崔颖，吴毅",
   "journal": "中国惯性技术学报，2024，32(9)：932-937",
   "chunks": [
    {
     "page": 1,
     "text": "第 32 卷第 9 期 2024 年 9 月文章编号 1005 一 6734 （ 2024 ） 09 ． 0932 ． 06 中国惯性技术学报 JournaI of Chinese lnertial Techn010gy Vol.32 No.9 Sep. 2024 doi 彐 0 ． 13695 ／ j ． cnk1.12 一 1222 / 03 ． 2024 ． 09 ． 011 激光陀螺机抖控制的 DDS 锁相频率合成方法及其国产化设计王磊 ， 许浩 ， 邓力珲 ， 崔颖 ， 吴 （ 西安航天精密机电研宄所 ， 西安 710100 ） 摘要 ： 激光陀螺通常采用数模转换器 （ DAC ） 配合模拟乘法器产生正弦自激振荡的机抖控制方式 ， 乘法器模块现阶段没有国产化替代方案 ， 存在自激振荡在高低温条件下偶发不起振问题 。"
    },
    {
     "page": 1,
     "text": "因此 ， 选用国产化微处理器 MCU 配合 DAC 替换乘法器模块 ， 采用捕获抖动过零信号快速获得控制相位 ， 使用 PI 控制器进行相位一频率差运算 ， 采取查找表方式实现频率合成 ， 输出周期驱动信号 （ 正弦信号或三角波信号 ） ， 实现抖动偏频闭环控制 。 所提方案在某三轴一体小型化三自惯组产品 50 型陀螺控制系统中应用 ， 实现了关键器件的国产化替代设计 ， 且陀螺系统固定位置百秒计数均值的标准方差优于 5 ‰ 。 关键词 ： 机抖控制 ； 锁相环 ； 频率合成 ；"
    },
    {
     "page": 1,
     "text": "国产化中图分类号 ： U666 彐文献标志码 ： A DDS phase-locked frequency synthesis method for laser gyro dithered control and it's localize design WANG Lei, XU Hao, DENG Lihui ， CUI Ying, WU Yi (XI'an Aerospace Precision Electromechanical lnstitute, Xi ， an 710100 China) Ab stract ： Laser gyro usually use the DAC and analog multiplier tO generate sine self-excited oscillation control mode. At present, there is no localize design for the multiplier, and the self-excited oscillation occasionally fails under the condition 0f high or low temperature. Therefore, the localize MCU and DAC devices are selected t0 replace the analog multiplier module, the control phase is quickly captured by the dithered zero-crossing signal, PI controller is used for phase-frequency difference calculation and cycle driver signal (sine signal or triangular wave signal) is output by lock-up table, so as t0 realized dither closed-loop control. The proposed scheme has been applied in a miniaturize assembly IMU with three 50-type laser gyro. The localize design 0f key components is realized, and the standard variance of 100 s count mean Of fixed position gyro system is better than 5 ％ 0 ． Key words: dithered control; phase-locked loop, direct digital synthesis ；"
    },
    {
     "page": 1,
     "text": "localize design 激光陀螺的工作原理基于 sagnac 效应 ， 光学上存在 “ 闭锁效应 \" 导致的测量误差 ， 机抖偏频技术是解决该问题目前最成熟的控制方案 ， 在工程实践领域获得了广泛应用 ； 机抖偏频系统具有频率稳定性高 、 谐振频率跟踪稳定的特点 ， 可以有效提高激光陀螺的测量精度 。 在抖动谐振点跟踪方法上 ， 文献卩 ] 中提出采用锁相环 （ PLL ） 实现对抖动机构谐振频率的跟踪 ， 从控制原理方面论述了锁相控制的可行性 ； 其它文献则采用了多种电路方式实现锁相控制 ， 例如采用 CD4046 收稿日期 ： 2023 一 1 凵 4 ；"
    },
    {
     "page": 1,
     "text": "修回日期 ： 2024 ． 06 ． 08 基金项目 ： 陕西省自然科学基金 （ 2022JM 一 355 ） 模拟器件实现 [ 2 ] 或采用 FPGA 数字锁相方式实现 [ 3 ] ， 这两种方式的电路均存在控制电路产品体积较大的情况 ， 文献 [ 2 ] 需要增加噪声注人乘法器与模拟调理电路 ， 文献 [ 3 ] 需要 DSP 与 FPGA （ 含配置芯片 ） 及多组电源供电芯片 ， 不利于小型化 、 集成化的问题 。 传统抖动输出驱动级大多采用 DAC 数模转换器配合乘法器合成正弦频率输出的自激振荡方式 [ 4 ] 或二态方波开关驱动的它激振荡方式 [ 5 ] ， 该方式存在调整参数范围窄 、 控制刚度低 、 频率稳定性低 ， 且乘法器器件现阶段没有国产化替代器件 ； 而三态方波激励振作者简介 ： 王磊 （ 1980 一 ） ， 男 ， 研究员 ， 从事激光陀螺控制研究 。  ℃ nki.net"
    },
    {
     "page": 2,
     "text": "荡方式虽然频率稳定性高 ， 过锁区角速度快 ， 但在小型化惯组产品应用条件下 ， 受产品重量轻 、 体积小 、 质心偏移等影响 ， 三轴之间抖动耦合现象较为严重 [ 6 ] ， 易造成锥摆效应囝 ， 影响惯组精度 。 对比三态方波 、 自激振荡 、 频率合成的三种抖动偏频控制技术方案的优缺点 ， 如表 1 所示 。 表 1 技术方案比较 Tab.1 Technical design Compare 1 DD s 锁相频率合成抖动控制系统组成抖动控制系统由抖动输人检测模块 、 锁相及 DDS 合成控制模块 、 稳幅及噪声注人控制模块 、 抖动输出模块四大部分组成 ， 如图 1 所示 。"
    },
    {
     "page": 2,
     "text": "抖动输出施加于抖轮组件 ， 驱动陀螺抖动 ， 通过传感器反馈电信号至抖动输人检测模块 ， 模块提取边沿用于锁相及 DDS 合成控制子系统 ， 提取幅值同于稳幅控制及噪声注人子系统 ， 两个模块合成控制幅值后的周期驱动信号通过抖动输出电路模块施加于抖轮组技术方案三态方波乘法器自激振荡 DDS 频率合成 (PLL) 优点起抖可靠 、 过锁区角速度快 、 控制脉宽窄 、 控制效率高 ， 单陀螺应用测量精度高 ， 频率稳定性高谐波噪声小 ， 测量精度高 ， 三轴一体三自惯组测量精度高谐波噪声小 ， 测量精度高 ， 它激振荡不存在起抖异常问题 ， 轴一体三自惯组测量精度高 ， 体积小缺点频谱谐波噪声丰富 ， 听觉噪声较大 ， 三轴一体惯组抖动耦合扰动明显抖动输人输出耦合性高 、 调整参数范围窄 、 偶发起抖异常 ， 频率稳定性低 ， 乘法器易饱和输出运算量大对 MCU 要求高件 ， 实现抖动闭环控制 。"
    },
    {
     "page": 2,
     "text": "抖轮功率驱动模块 DAC 抖动输出传感器反馈 （ 检抖线圈 ） AD620 信号放大器边沿提取 ． “ 斜动输入 、 测近年来国外芯片禁令限制逐步加压 ， 对产品关键芯片进行国产替代 、 实现自主可控迫在眉睫 ， 根据产品特点国产替代通常采用芯片替代 、 功能替代 、 系统替代方式 ， 模拟乘法器 AD835ARZ 国内现阶段不能实现芯片替代 、 功能替代 ， 且自激振荡方案存在些许瑕疵 ， 本文提出一种它激振荡方式的锁相频率合成替代方案 ， 可以提高陀螺工作可靠性和抖动频率稳定性 ， 且保持陀螺的高精度特性输出不变 。 本文采用国产化 MCU 器件 CS32F103CB 与国产化数模转换器件 SDA5638BMF 配合软件算法实现直接频率合成 ， 代替了模拟乘法器 AD835ARZ, 满足了电路 100 ％ 国产化要求 ； 电源品种单一 ， 只需要采用 3 ． 3 v 供电 ， 不需要额外的电源转换芯片 ；"
    },
    {
     "page": 2,
     "text": "通过软件 DD s 频率合成输出的周期正弦信号或三角波信号 ， 其抖动噪声谐波分量低 ， 控制频率输出稳定性高 ， 实际抖动输出加噪效果良好 ， 惯组产品的百秒方差测量精度优于 5 ‰ ， 测量精度不低于自激振荡抖动方式 ， 有效提高了产品的控制可靠性 。 此方案具备系统外围器件少 、 体积小特点 ， 在满足精度要求的同时可提高系统可靠性并满足国产化及小型化要求 。  ℃ nki.net 锁相及 DDS 合成控制稳幅控制及噪声注入 ： MCU 图 1 抖动控制系统原理图 Fig. 1 Dithered control system diagram 抖动的全数字化控制回路及噪声注人方法历经多年的设计持续改进 ， 方案成熟可靠 ， 如文献 [ 8 ] 在 1991 年提出了抖动全数字化控制方法 ， 文献 [ 9 ] 在 1996 年提出了抖动增益回路控制方法 ， 文献卩 0 ] 在 2020 年中又提出了噪声注人方法及具体电路 。"
    },
    {
     "page": 2,
     "text": "本文采用了传统的数字化 PI 控制器及随机噪声注人方法 ， 主要在锁相及 DDS 合成控制方法上进行了改进设计 。 2 激光陀螺特性分析激光陀螺抖动系统可以看做一个典型的二阶振荡环节卩 ] ， 其传递函数为 ： 2 CD s2 +2$0+0 2 式 0 ） 中为抖动机构的谐振频率 ， 《 为阻尼系数 。 某 50 型陀螺产品 ， 常温谐振工作点约为 640 Hz ， 采用检抖线圈将感应信号放大 120 倍 ， 进行数据采集 ， 幅频特性结果如图 2 所示 。"
    },
    {
     "page": 3,
     "text": "934 甚 0 ． 2 0 0 中国惯性技术学报第 32 卷工 550 600 频率 ／ Hz 650 700 641 ． 5 640 ． 5 640 639 ． 5 639 638 ． 5 638 60 80 1 佣和频 / Hz 120 140 图 2 幅频特性 Fig.2 Amplitude-frequeny characteristic 输人频率与谐振频率的相频特性如图 3 所示 ， 相差 AO 和频率差 Af 单调递减 ， 基本呈线性关系 。 频率与相位计算公式为 ： 1 1 丆 1 丆 2 AO= ， 360 1 式 （ 2 ） 中 AO 为采集相位差 ， 丆 1 为谐振中心频率 ， 丆 2 为反馈频率 。"
    },
    {
     "page": 3,
     "text": "80 60 40 20 0 ． 20 一一 ） ， 360 （ 2 ） 图 4 陀螺谐振频率特性 Fig.4 Gyro resonant frequency 温度漂移会导致抖频的变化 ， 温度升高时抖动谐振频率单调递增 ， 现有产品抖轮的全温范围内 （ 一 40 ℃ ～ + 70 ℃ 斟轮谐振频率变化量不超过 20 Hz 。 抖动幅值噪声注人 、 谐振频率温度漂移是造成抖控频率产生偏差的主要原因 。 3 锁相控制抖动控制锁相环基本原理如图 5 所示 ， 包括了鉴相器 （ PD ） 、 锁相滤波器 （ LF ） 和压控振荡器 （ ） 三部分 ， 幅值噪声注人至功率放大器 ， 温度漂移影响作用于压电陶瓷 。"
    },
    {
     "page": 3,
     "text": "鉴相器通过对中心谐振频率月和反馈频率丆 2 进行相位采集 ， 产生相位误差 AO 信号 ， 环路滤波器对信号中的噪声滤波后产生频率控制量荪控制抖动系统在中心谐振频率丆 1 附近输出频率丆 2 ， 直到相位锁定 、 消除频差 [ 6 ] 。 600 频率 / Hz 图 3 相频特性 650 7 鉴相器 (PD) Fig. 3 Phase-frequeny characteristic 产品常温下稳幅目标幅值与和频 、 谐振频率的对应关系 ， 如表 2 、 图 4 所示 ， 当目标幅值增加时 ， 和频呈上升趋势 、 谐振频率呈下降趋势 ， 故通过稳幅系统施加不同幅值比例的随机噪声等效于给控制系统注人随机频率扰动 。"
    },
    {
     "page": 3,
     "text": "表 2 陀螺谐振频率特性 Tab.2 Gyro resonant frequency 幅值噪声注入 AO 环路滤波器 (LF) 线圈传感器压控振荡器 (VCO) 功率放大器压电陶瓷温度漂移目标幅值 / V 0 427 0 488 0 ． 549 0 ． 611 0 ． 672 0 ． 733 0 ． 794 0 ． 855 和频 /kHz 65 75 105 116 127 137 谐振频率 / Hz 64L36 640 ． 99 640 ． 59 640 ． 07 639 ． 66 639 ． 25 63 & 84 638 ． 43 图 5 抖动控制锁相环原理图 Fig.5 Dither PLL contol diagram 陀螺抖动系统因为抖幅噪声注人的原因 ， 实际采集频率会在谐振频率附近有大幅跳动 ， 造成工作相位与频率的剧烈变化 ；"
    },
    {
     "page": 3,
     "text": "提高锁相误差的稳定性有利于提高陀螺的测量精度卩 1 ] ， 所以需要通过积分器 、 死区控制器 、 饱和限幅器等实现输出的稳定 。 本方案为了克服抖轮谐振频率的随机噪声注人及温度漂移引起的相位误差变化 ， 环路滤波器设计与传统低通滤波器方式不同 ， 设计为一种数字式鉴相及频率合成双 PI 控制器 ， 如图 6 所示 。  ℃ nki.net"
    },
    {
     "page": 4,
     "text": "图 6 双 PI 控制器 Fig. 6 DoubIe PI ControI 通用交流功率电源因负载容抗 、 感抗的变化造成负载率调整 ， 产生控制相位变化 ， 控制频率通常使用高精度晶体产生近似无变化 ， 因功率电源的负载特点多为缓变 ， 采用一组控制器稳定相位即可 ； 激光陀螺抖动控制的特点是加噪后频率 、 相位离散度均较高 ， 且抖轮工作频率温漂明显 ， 变化量可超过工作频率的 2 ％ ， 所以相位频率双控制器才具有了必要性 。 PI 控制器 1 相位死区设置为士 2 。 ， 最大输出范围为士 40 。 ， 饱和输出对应频率差输出范围 Af 为士 20 Hz ， 含控制噪声的采集相位差 AO 通过 PI 控制器 1 后进人闭环控制 ， 使相位和始终处于死区范围内 ， 频率差 Af 保持零输出不变 ；"
    },
    {
     "page": 4,
     "text": "中心频率通过 PI 控制器 2 后不断调整 ， 保证长时间温度变化时跟随谐振中心频率点丆 1 变化 ， 闭环稳定工作后当前输出频率丆 2 即为谐振中心点频率 。 4 DD s 直接频率合成控制直接频率合成技术 （ Direct Digital Synthesizer, DDS ） 可以产生频率快 、 相位可控的周期信号卩 2 ] ， 广泛应用于各类交流电源系统中卩 3 ] ， 抖动驱动输出的正弦信号需要能够同时调幅和调频 ， 采用 DDS 技术可以快速调整幅值 、 提高抖动及噪声注人的效率 ， 而通常的模拟正弦发生器由于存在低通滤波器限制了幅值 、 频率的快速变化 ， 导致噪声注人序列失真 。 本方案设置一个 8192 点查找表 ， 输出数值范围为 0 、 4095 ， 其 DAC 模块为单边输出 0 、 2 ． 5 v 电压 ， 通过电路转换后 ， 变为士 L25 v 的对称双边正弦波 。"
    },
    {
     "page": 4,
     "text": "计算查找表序号时 ， 由于定点计算会产生士 1 的序号误差 ， 产生频率偏差 ； 不同抖频的陀螺频率合成误差如表 3 所示 ， 300 、 750 Hz 范围内频率合成的最大误差第 9 期相位差反愤频 fl 一 30 噪声 ， 不适用于三轴一体的小型化设计方案 。 王磊等 ： 激光陀螺机抖控制的 DDS 锁相频率合成方法及其国产化设计 935 频辜差蟹 kl 酽对应 ± 20Hz 积分器 1 DDSÉ5fi* 控制頻中心谌预辜例 2 积分器 2 的理想标准信号进行 FFT 频谱分析 ， 之间的差异性分析如下 ， 确认频谱能量主要分布在 490 、 500 Hz ， 如图 7 、 图 8 所示 ， 正弦波没有其他谐波分量 ， 三角波谐波分量在频率低于 490 Hz 后衰减至 ． 40 dB 以下 ， 对其他频率的扰动影响较小 。"
    },
    {
     "page": 4,
     "text": "1 0 1 二三 ． 0 ． 5 0 1 0 1 二三 1 时间 / ms 1 时间 / ms 图 7 周期信号 Fig.7 Peri0dic signal 正弦波 2 三角波 2 ℃ ℃ ． 0 ． 5 0 0 一 10 ． 20 40 ． 50 490 0 一 10 ． 20 ． 30 40 ． 50 490 492 492 494 496 频率 / Hz 494 496 频率 / Hz 正弦波频谱分析 498 三角波频谱分析 498 图 8 周期信号频率分析 Fig.8 Peri0dic signal FFT 对幅值为 1 v 频率 500 Hz 不同占空比 （ 25 ％ 、 12 ％ 、 4 ％ ） 的调宽方波进行 FFT 分析 ， 确认频谱能量主要分布 450 、 500 Hz ， 谐波分量在频率不低于 450 Hz 时 ， 仍然高于 ． 25 dB ， 如图 9 、 图 10 所示 ；"
    },
    {
     "page": 4,
     "text": "实际使用过程中 ， 也发现调宽方波脉宽越窄谐波噪声越丰富 ， 故脉宽窄 、 效率高的三态方波控制会产生更多的谐波 0 ． 05 、 0 彐 Hz 。"
    },
    {
     "page": 4,
     "text": "序号误差 + 1 0 表 3 频率合成误差 Tab.3 Frequency space 300 Hz 300 ． 04 300 ． 00 299 ． 96 500 Hz 500 ． 06 500 ． 00 499 ． 94 750 Hz 750 ． 09 750 ． 00 749 ． 91 0 0 0 0 0 0 0 ． 2 0 ． 2 0 ． 2 0 ． 4 0 ． 4 0 ． 4 0 ． 6 0 ． 6 0 ． 6 0 ． 8 时间 / ms 0 ． 8 时间 / ms 0 ． 8 时间 / ms 25 ％ 方波 2 12 ％ 方波 2 4 ％ 方波 2 DDS 直接频率合成输出周期信号可为正弦波 、 角波 、 调宽方波信号 ， 本文分别对三种波形进行 FFT 分析 ， 对照频谱特性进行分析 ， 最终选择正弦波和二角波周期信号方式 ；"
    },
    {
     "page": 4,
     "text": "对三种波形分别取 IV 、 500 Hz  ℃ nki.net 图 9 方波信号 Fig.9 Square signal"
    },
    {
     "page": 5,
     "text": "936 0 ℃ 一 10 450 0 ℃ 一 10 450 0 ℃ 一 10 450 中国惯性技术学报 25 ％ 方波 FFT 455 455 455 460 460 460 465 465 465 470 475 480 频率 / Hz 470 475 480 频率 / Hz 470 475 480 频率 / Hz 485 485 485 4 495 500 12 ％ 方波 FFT 4 495 500 4％ 方波 FFT 4 495 500 R3 R2 R5 DIT 第 32 卷 R6 R9 C2 DIT V2 R10 R8 图 10 方波信号频谱分析 Fig.10 Square signal FFT 5 电路国产化设计本文的电路设计方面主要目标为替换微处理器 MCU 和模拟乘法器 AD835ARZ ， 现有设计中 ， MCU 选用国产化 MCU 器件 CS32F103CB ， 与国产化 DAC 器件 SDA5638BMF 配合软件算法实现直接频率合成 ， 代替了进口器件 STM32F373VC 和模拟乘法器 AD835ARZ ， 满足了系统 100 ％ 国产化要求 ；"
    },
    {
     "page": 5,
     "text": "其它方法如采用单电源供电减少元器件种类及数量卩 4 ] ， 运放 、 比较器 、 三极管 、 电阻 、 电容等多种国产化器件替代方案等 ， 不再赘述 。 电路中与本方案相关的电路如抖动输人检测电路模块 、 抖动输出电路模块 ， 其电路形式如图 11 、 图 12 所示 。 输人的相位采用施密特触发比较器提取边沿 ， 如图所示 ， 其正负向滞回电压为 ： 厂 = 0 V 5 ， 12 （ 4 ） 1 1 + 12 + 14 式 （ 3 ） （ 4 ） 中 ， 0 为施密特触发器负向触发电平为施密特触发器正向触发电平 。 图 12 抖动驱动原理图 Fig.12 Dither Power driver diagram 6 实验验证 6 ． 1 频率稳定性验证在单陀螺产品上对照了采用乘法器自激振荡方案 、 DD s 合成方案的控制频率输出稳定性对照 ， 如表 4 所示 。"
    },
    {
     "page": 5,
     "text": "DD s 频率合成方案控制过程中 ， 频率稳定性得到显著提升 。"
    },
    {
     "page": 5,
     "text": "表 4 Tab.4 技术方案控制目标码驱动施加噪声 （ 抖动输出 ） 实际目标变化量 （ 反馈输人 ） 驱动输出工作频率抖动反馈工作频率直流光强波动范围抖动控制参数分析 Dither data analysis 自激振荡方式 OSC 1000bit 50 ％ 约 23 ％ 640 ． 24 士 L21 Hz 640 ． 24 士 L21 Hz 1.4 巧 、 1 432 V (A=17mV) DDS 合成方式 （ 正弦输出 ） 1000bit 50 ％ 约 23 ％ 640 ． 08 士 0 ． 05 Hz 640 ． 08 士 0 ． 20 Hz L426 、 L431 V （ A=5 mV ） VS+ R12 R11 +5V R14 MCU 采集 R13 过零信号图 11 比较器原理图 Fig.11 comparator diagram 抖动输出电路模块的功率驱动输出电路如图 12 所示 ， RI = 、 2 = 4 ， 整个驱动组件构成了一个差动放大器 ， 放大倍数如式 （ 5 ） 所示 ： （ 5 ） 通过运动仿真分析可知 ， 陀螺抓卡组件在抖动过程中受到抖动的运动调制 ， 产生微小形变导致腔长变化 ， 自激振荡方案中抖轮的正负向抖动幅值不可控 ， 抓卡组件在抖动正负方向产生的形变量不一致 ， 直流光强会叠加一个低频扰动 ， 造成直流光强波动 ；"
    },
    {
     "page": 5,
     "text": "通过 DD s 合成驱动频率输出后 ， 抖动控制频率稳定性提高 ， 交流周期驱动信号正负对称性得到了改善 ， 叠加在直流光强扰动明显变小 ， 稳频控制的精度也得到了提高 。 6 ． 2 DDS 合成输出精度测试采用国产化方案改造后的产品 ， 在静态条件下 ， 抖动分别通过 DDS 频率合成方式施加三角波 、 正弦波周期信号进行 2 h 稳定性测试 ， 记录共 72 组陀螺输出脉冲数百秒计数均值 （ 单位 ： (0)/h ） ， 对数据序列求标准方差 ， 标准方差如式 （ 6 ） 所示 ， 测试方案如图 13 所小 。 测量结果与自激振荡方式做对照测试 ， 测试结果如表 5 所示 。 中国知网火 2 火 1 式 （ 5 ） 中 ， Kdlt 为抖动驱动输出放大倍数 。 https://www ℃ nki.net"
    },
    {
     "page": 6,
     "text": "参考文献 （ References) ： 937 乥 0 一到 2 式 （ 6 ） 中 ， 表示标准差 ， / 7 表示总数 ， 表示序号 ， 表示第 i 个百秒计数值 ， f 表示百秒方差均值 。"
    },
    {
     "page": 6,
     "text": "ATTL 《 100s ， 《 BTTL FPGA COMPUTERe 图 13 测试方案 Fig.13 Measurement sheme 表 5 测量精度分析 Tab.5 measurement accuracy analysis 工作自激振荡 OSC DDS SIN 正 DDS TRI 方式第一组第二组第三组第四组第五组正弦方式 / ‰ 弦波方式 / ‰ 角波方式 ／ ‰ 4 ． 36 4 ． 84 4 ． 01 4 巧 2 3 ． 83 4 ． 95 4 ． 45 4 ． 巧 3 ． 52 4 ． 26 4 ． 59 4 ． 97 421 3 ． 84 4 巧 6 绘制百秒方差测试数据包络线对比分析 ， 三种方式包络线基本一致 ， 均在 3 ． 52 ‰ 、 4 ． 97 ‰ 之间 ， 说明二种方式的实现效果基本保持一致 。 均能达到 50 陀螺一级品的要求 。"
    },
    {
     "page": 6,
     "text": "（ 注 ： 一级品方差小于 5 ％ 0 ， 二级品方差小于 7 ‰ ， 三级品方差小于 10 ‰ ） 。"
    },
    {
     "page": 6,
     "text": "田 [ 2 ] [ 3 ] [ 4 ] [ 5 ] [ 6 ] 囝汤建勋 ， 万钧力 ， 张广发 ． 用锁相环跟踪抖动机构自然频率的抖动控制方法 [ J ] ． 测控技术 ， 2000 ， 19 （ 8 ） ： 28 一 29 ． Tang J, Wan J, Zhang G. A dither control method which tracks the drift of dither mechanism s nature frequency with a phase lock loop[J] ． Mesurement & Contr01 Technology, 2000 ， 19 （ 8 ） ： 28 一 29 ． 王昊仁 ， 马家君 ， 曾维 ， 等 ． 基于 CD4046 的激光陀螺抖动控制技术 [ J ] ． 电子设计工程 ， 2021 ， 2907 ） ： 25 一 29 ． WangH ， Ma J, Zeng W, et al. Mechanical dither control technology 0f laser gyro based on CD4046 [J] ． EIectronic Design Engineering, 2021 ， 2907 ） ： 25 一 29 ． 谭汉清 ， 马二杰 ， 李超 ． 激光陀螺闭环抖动控制技术研究 [J] ． 导航定位与授时 ， 20 巧 ， 2 （ 4 ） ： 72 一 76 ． Tan H Ma E, Li C. CIosed-loop dither control technology 0f laser gyro[J]. Navigation Positioning & Timing, 20 巧 2 （ 4 ） ： 72 ． 76 ． 段勇 ， 段导妮 ， 陈明 ． 激光陀螺抖动偏频电路的设计与实现 [ J ] ． 机电一体化 ， 2008 ， 05 ： 57 巧 9 ． Duan Y, Duan D Chen M. The design and implement 0f laser gyro dither bias circuit[J] ． Mechatronics, 2008 05 ： 57 巧 9 ． 梁浩 ， 李锦成 ， 王冬梅 ， 等 ． 一种数字式激光陀螺腔长和抖动控制系统 [ J ] ． 导航与控制 ， 2018 ， 17 （ 4 ） ： 51 巧 5 ． Liang H, Li J, Wang D et al. A digital laser gyro path length and dither control system[J] ． Navigation and control, 2018 ， 17 （ 4 ） ： 51 巧 5 ． 郭建刚 ， 黄世涛 ， 李志华 ， 等 ． 机抖式激光陀螺抖动效率影响因素研究 [ J ] ． 空间控制技术与应用 ， 2019 ， 45 （ 6 ） ： 73 ． 7 & Guo J, Huang S, Li Z, et al. lnfluence factors 0f dithermg efficiency of DRLG[J] ． Aerospace Contr01 and Application, 2019 ， 45 （ 6 ） ： 73 一 7 & 翁浚 ， 陈学忠 ， 刘建宁考虑幅相频畸变的激光惯导圆 0 ℃ 55 005 004 0035 003 1 +OSC ． - 噦 - DDS TRI 5 2 3 测试组 / 个图 14 测量方差包络线 4 Fig.14 Measurement vanance envelope 7 结论抖动的本质是机械运动 ， 振动 、 冲击等恶劣力学工作环境条件下会使抖动工作频率离散度增大 ， 提高频率稳定性 ， 有利于提高陀螺的环境适应性能力 。"
    },
    {
     "page": 6,
     "text": "采用国产化 MCU 和 DAC 器件实现的 DDS 锁相合成方案 ， 满足了产品 100 ％ 国产化替换的要求 ， 克服了自激振荡方式偶发不起振问题 ， 有效地提高了抖动控制频率的稳定性 ， 提高了产品的工作可靠性和环境适应性 ， 降低了恶劣力学环境条件下抖动对稳频带来的噪声影响 ； 新方案保证了产品测量精度维持一级品的高精度 ， 测量百秒方差不低于 5 ‰ 。"
    },
    {
     "page": 6,
     "text": "℃ nki.net 锥算法设计 [ J ] ． 中国惯性技术学报 ， 2020 ， 28 （ 3 ） ： 302 ． 30 & Weng J, Chen X, Liu J. Coning compensation algorithm design Of laser lnertial navigation system considering amplitude and phase frequency distortion[J] ． Journal 0f Chinese lnertial Technology, 2020 ， 28 （ 3 ） ： 302 一 30 & [ 8 ] BeverIy HiIIs, calif. Ring Laser Gyroscope Dither Drive System And Method[P] ． US 4 ， 981 ， 359 Jan.1 1991 [ 9 ] Minneap01is, Minn Laser Gyro Dither Strippr Gain Correction Method And Apparatus[P]. US 5 486 ， 920 Jan.23, 1996 ． 卩 0 ] 王亮 ， 谢劲励 ， 赵永力 ， 等 ． 一种激光陀螺抖动噪声的注人方法及电路 [ p ] ． CN 110645971 A, 2020 ． 0L03 ． 卩 1 ] 赵万良 ， 夏昕 ， 成宇翔 ， 等 ． 锁相环相位误差对半球谐振陀螺零偏影响分析与校准卩 ] ． 中国惯性技术学报 ， 2022 ， 30 （ 5 ） ： 620 一 625 ． Zhao W, Xia X, Cheng Y, et al. Analysis and calibration 0f the effect 0f phase-locked loop phase error on the bias 0f hemisphencal resonant gyroscope [J] ． JournaI of Chinese lnertial Technology, 2022 ， 30 （ 5 ） ： 620 ． 625 ． [ 12 ] 范忠 ， 张红梅 ． 基于锁相环技术的直流电机调速控制 [J] ． 电工电气 ， 2011 ， 4 ： 4 凵 4 Fan Z, Zhang H. DC Motor speed control based on phase-locked loop technique [J] ． Electrotechnics Electric, 2011 ， 4 ： 41 ． 44 ． 卩 3 ] 周斌 ， 李志钧 ， 赵淳生 ， 等 ． 基于 DDS 的超声电机驱动电源 [ J ] ． 压电与声光 ， 2002 ， 24 （ 3 ） ： 202 一 204 Zhou B Li Z, Zhao C, et al. A driving power 0f ultrasonic motor base on DDS [J] ． Piezoelectrics & Acoustooptics, 2002 ， 24 （ 3 ） ： 202 一 204 ． 卩 4 ] 梁浩 ， 何川 ， 范明明 ， 等 ． 一种单边供电的激光陀螺抖动电路及抖动控制方法 [P] ． CN H0530354A ． 2019 彐 2 ． 03 ．"
    }
   ]
  }
 ]
};
