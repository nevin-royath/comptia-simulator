/* =====================================================
   CompTIA A+ 220-1201 Exam Simulator
   exam1.js — Exam 1: Hardware Deep Dive
   Save to: comptia-simulator/data/exam1.js

   75 MCQ + 15 PBQ = 90 questions
   Domain weightings (220-1201 spec):
     Hardware                       : 25% → 22 Qs
     Networking                     : 20% → 18 Qs
     Troubleshooting                : 29% → 26 Qs
     Mobile Devices                 : 15% → 14 Qs
     Virtualization & Cloud         : 11% → 10 Qs
   PBQ type: drag-drop
   Difficulty: EXTREME throughout
   ===================================================== */

const EXAM_QUESTIONS = [
  /* ==========================================
   HARDWARE  (MCQ 1–22)
   ========================================== */
  {
    id: 1,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is building a workstation for a video production company. The build includes an Intel Core i9-13900K processor, an ASUS ROG Maximus Z790 motherboard, and four 32GB DDR5-6000 DIMMs. After assembly the system completes POST and enters Windows, but the memory subsystem reports 64GB instead of 128GB, and XMP Profile 3 fails to apply. The technician confirms all four DIMMs are fully seated. The BIOS reports slots A1 and B1 as populated, while A2 and B2 report 'No Module Detected' despite physical modules being present. Reseating the DIMMs in A2 and B2 produces no change. Swapping the A1 and B1 modules into A2 and B2 results in those modules also being undetected. Which of the following MOST accurately identifies the root cause?",
    simplified_text:
      "PC only sees 2 of 4 RAM sticks. Swapping sticks into the broken slots still shows nothing. What is wrong?",
    options: [
      "A. The DDR5-6000 modules exceed the Z790 platform's maximum supported DDR5 frequency and the BIOS is disabling A2 and B2 to maintain stability at a lower validated frequency",
      "B. Slots A2 and B2 on the motherboard have a physical layer fault — damaged socket pins, broken PCB trace, or failed memory channel circuitry — preventing detection of any module regardless of which module is inserted",
      "C. The i9-13900K's integrated memory controller does not support quad-channel DDR5 and is limiting operation to dual-channel across A1 and B1 only",
      "D. XMP Profile 3 requires all four DIMM slots to be populated with identical modules from the same manufacturing batch; mismatched batch codes are causing A2 and B2 to be disabled by the BIOS",
    ],
    correct_answer: "B",
    explanation:
      "The definitive diagnostic is that swapping known-good modules from A1/B1 into A2/B2 still yields 'No Module Detected'. This eliminates the DIMMs as the fault. If the modules themselves were bad, they would fail in any slot. If it were a frequency or XMP issue, the slots would still detect the module at JEDEC default speed. The only explanation consistent with zero detection regardless of which good module is inserted is a hardware fault in the slot itself — damaged socket pins (DDR5 uses 288-pin DIMM with very fine pitch), a broken PCB trace on the memory channel routing, or a failed memory channel circuit on the motherboard. The fix is motherboard replacement or RMA.",
    keywords: [
      "DDR5",
      "DIMM slot",
      "memory channel",
      "XMP",
      "socket pins",
      "motherboard fault",
    ],
    estimated_time: 100,
  },

  {
    id: 2,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A systems engineer notices that a rack-mounted server running dual Intel Xeon Platinum 8380 processors and 1.5TB of DDR4-3200 ECC RDIMM across 24 DIMM slots is performing significantly below expected memory bandwidth during NUMA-aware benchmarks. The benchmark tool reports that inter-node memory latency is 340ns — nearly double the expected 180ns. CPU utilization is symmetrical across both sockets. All 24 DIMMs pass 8-pass ECC diagnostics. The BIOS shows both processors detected and all DIMMs populated correctly. Memory channels on Socket 0 report 8 active channels; Socket 1 reports only 6 active channels. Which of the following is the MOST likely cause of the asymmetric channel configuration on Socket 1?",
    simplified_text:
      "Server with two CPUs has unequal active memory channels — 8 on CPU0, only 6 on CPU1. Memory tests pass. What is wrong?",
    options: [
      "A. The two Xeon Platinum 8380 processors have different steppings, and the older stepping on Socket 1 only supports 6 memory channels at DDR4-3200 speeds",
      "B. Two of the DIMM slots on Socket 1's memory channels are populated with DIMMs from a different vendor whose SPD data is not recognized by this BIOS version, causing those channels to be disabled",
      "C. Two memory channels on Socket 1 are non-functional due to either a CPU-side memory controller defect or physical damage to the DIMM slots or PCB traces serving those channels, causing the platform to disable them and operate asymmetrically",
      "D. The UPI (Ultra Path Interconnect) link between Socket 0 and Socket 1 is operating at half-width, reducing available inter-socket bandwidth and causing the benchmark tool to misreport 6 active channels on Socket 1",
    ],
    correct_answer: "C",
    explanation:
      "The Xeon Platinum 8380 supports 8 DDR4 memory channels per socket. Socket 0 shows all 8 active — correct. Socket 1 shows only 6 — 2 channels are missing. All DIMMs pass diagnostics, which tests the DRAM chips themselves, but cannot diagnose a failed memory controller channel or a broken PCB trace between the socket and DIMM slots. The platform detects the imbalance and disables the affected channels rather than operating in an error state. The fix requires identifying whether the fault is in the CPU's memory controller (CPU replacement) or in the motherboard's socket/PCB routing (board replacement). SPD mismatch would show as detection errors, not silent channel disabling.",
    keywords: [
      "NUMA",
      "memory channels",
      "Xeon",
      "RDIMM",
      "memory controller",
      "socket",
      "DDR4",
    ],
    estimated_time: 105,
  },

  {
    id: 3,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A field technician is replacing a failed NVMe SSD in a Dell Precision 7760 laptop. The original drive is a 512GB PCIe Gen 4 x4 M.2 2280 NVMe SSD. The technician installs a 1TB PCIe Gen 4 x4 M.2 2280 replacement and reassembles the laptop. Upon boot the UEFI does not detect the replacement drive. The technician reseats the drive twice with no change. A different known-good 512GB PCIe Gen 3 x4 NVMe SSD is installed and is immediately detected by the UEFI. The Dell service manual states the M.2 slot supports PCIe Gen 4. The replacement 1TB drive is confirmed functional on another workstation. Which of the following MOST precisely explains the failure to detect the replacement 1TB PCIe Gen 4 drive?",
    simplified_text:
      "New Gen 4 NVMe not detected in laptop. Old Gen 3 NVMe works fine in the same slot. New drive works in another PC. What is the issue?",
    options: [
      "A. The replacement 1TB drive's capacity exceeds the Dell Precision 7760's UEFI maximum addressable NVMe storage size of 512GB",
      "B. The Dell Precision 7760's UEFI/BIOS version does not include the NVMe device ID for the specific replacement drive's controller chip, requiring a BIOS update before the drive can be enumerated",
      "C. PCIe Gen 4 requires a higher voltage on the M.2 slot's 3.3V rail than Gen 3; the laptop's power delivery circuit for the M.2 slot is providing insufficient voltage for the Gen 4 controller to initialize",
      "D. The replacement drive uses an M-key connector while the laptop's M.2 slot is wired as B+M key, causing a pin incompatibility that prevents the PCIe Gen 4 lanes from being connected",
    ],
    correct_answer: "B",
    explanation:
      "PCIe Gen 3 and Gen 4 NVMe drives use the same electrical interface and voltage levels — voltage is not the differentiator. The B+M vs M-key explanation is incorrect because virtually all laptop M.2 slots and NVMe drives use M-key and are mutually compatible. The capacity limitation explanation has no technical basis in modern UEFI. The correct explanation is that Dell UEFI firmware enumerates NVMe devices in part using the controller's PCI device ID. If the replacement drive uses a newer NVMe controller not present in the BIOS device list, the UEFI may skip it during enumeration. The Gen 3 drive with an older, already-known controller is detected immediately. Updating the Dell BIOS to the latest version adds support for newer NVMe controller IDs and resolves the detection failure.",
    keywords: [
      "NVMe",
      "PCIe Gen 4",
      "M.2",
      "UEFI",
      "BIOS",
      "device ID",
      "NVMe controller",
    ],
    estimated_time: 100,
  },

  {
    id: 4,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a workstation that intermittently fails to POST. The failure rate is approximately 1 in 8 cold boots. On failed POST attempts, the system powers on, all fans spin at full speed, no video output is produced, and the system sits indefinitely without beeping. On successful POST attempts, the system operates normally for the remainder of the session with no instability. The system has a single GPU installed in the primary PCIe x16 slot and 32GB DDR4 RAM across four slots. A POST diagnostic card shows code 00h on failed attempts, indicating a CPU or very early firmware initialization failure. The technician swaps the CPU with a known-good identical unit — the intermittent failure continues. Which of the following should the technician investigate NEXT?",
    simplified_text:
      "PC fails to POST about 1 in 8 cold boots. POST code shows 00h suggesting CPU/firmware failure. Swapping CPU did not fix it. What to check next?",
    options: [
      "A. Replace the GPU since 00h POST codes can indicate PCIe initialization failures that only manifest during cold boot when the GPU's capacitors have fully discharged",
      "B. Inspect and replace the CMOS battery and clear NVRAM; a failing CMOS battery causes intermittent early firmware failures because UEFI variables cannot be loaded reliably, which presents as code 00h",
      "C. Examine the motherboard's CPU VRM (Voltage Regulator Module) components — replacing the CPU confirmed the processor is not the issue, and 00h with intermittent cold-boot failure points to the motherboard's power delivery to the CPU not stabilizing consistently during cold power-on transients",
      "D. Replace all four DDR4 DIMMs simultaneously since code 00h indicates the memory controller pre-initialization is failing before RAM training begins",
    ],
    correct_answer: "C",
    explanation:
      "POST code 00h indicates the system halted before or during the very first CPU initialization step. Replacing the CPU with a known-good unit eliminated the CPU as the fault. The intermittent nature (1 in 8 cold boots) with full stability once booted is characteristic of a component that needs time to stabilize — specifically, VRM inductors and capacitors that experience higher stress during cold power-on when component temperatures are low and inrush current characteristics differ. Failing or degraded VRM components (particularly MOSFETs or output capacitors) may not deliver the precise CPU core voltage required during the startup transient, causing early initialization failure. Once the board warms up, the VRM stabilizes. This requires motherboard replacement or advanced component-level repair.",
    keywords: [
      "POST code 00h",
      "VRM",
      "voltage regulator",
      "cold boot",
      "CPU initialization",
      "MOSFET",
      "motherboard",
    ],
    estimated_time: 105,
  },

  {
    id: 5,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A hardware technician is called to investigate a workstation where the operator reports a burning smell and the computer subsequently shut down and will not restart. The technician opens the case and identifies a visibly burned capacitor near the 24-pin ATX power connector on the motherboard. The PSU is a 750W 80 Plus Gold unit. The technician tests the PSU with a PSU tester and all voltage rails read within ATX specification: 12V reads 11.98V, 5V reads 5.02V, 3.3V reads 3.31V. The motherboard shows no other visible damage. Which of the following represents the MOST accurate assessment and recommended action?",
    simplified_text:
      "A capacitor near the 24-pin connector burned on the motherboard. PSU voltages all test fine. What should be done?",
    options: [
      "A. The PSU is confirmed good; replace only the capacitor using a soldering iron and replace the motherboard is unnecessary since the PSU tester confirms clean voltage rails",
      "B. The PSU tester results are unreliable because PSU testers apply minimal load and cannot detect transient overvoltage spikes that occur under real system load; the capacitor failure was caused by a voltage transient from the PSU; replace both the motherboard and the PSU",
      "C. Replace the motherboard only; the burned capacitor indicates a component failure on the board itself unrelated to the PSU, and the PSU test confirms no fault in the power supply",
      "D. The capacitor failure was caused by the system drawing more power than the 750W PSU could supply; upgrade to a 1000W PSU before replacing the motherboard",
    ],
    correct_answer: "B",
    explanation:
      "PSU testers apply a very light dummy load — typically 1-2A on each rail — to measure static voltages. This cannot replicate the dynamic transient conditions (load steps, ripple voltage, inrush spikes) that occur during real system operation. A PSU with a failing output filter capacitor or degraded regulation circuitry can pass a static tester while producing destructive voltage transients under real load. A burned capacitor near the 24-pin connector — the main power input — is consistent with an overvoltage or ripple event from the PSU rather than an isolated motherboard component failure. Best practice is to replace both: the motherboard (which has confirmed burn damage) and the PSU (which cannot be cleared by a static tester alone). Reinstalling a potentially faulty PSU risks destroying a new motherboard.",
    keywords: [
      "PSU tester",
      "capacitor",
      "overvoltage",
      "ATX",
      "transient",
      "voltage rail",
      "motherboard",
    ],
    estimated_time: 100,
  },

  {
    id: 6,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "During the assembly of a new high-performance workstation, a technician installs a 360mm AIO liquid cooler with the radiator mounted at the top of the case as an exhaust. The pump head is mounted on the CPU. After completing the build and running a 30-minute CPU stress test, temperatures stabilize at 94°C — significantly above the expected 65-70°C range for this cooler and CPU combination. The ambient temperature is 22°C. The pump is audibly operating. All three radiator fans are spinning at full speed confirmed by the BIOS fan headers. The CPU thermal interface material was applied using the center-dot method with a reputable paste. Which of the following represents the MOST likely cause of the elevated temperatures?",
    simplified_text:
      "AIO cooler gives 94°C instead of expected 65-70°C during stress test. Pump runs, fans run, TIM applied correctly. What is wrong?",
    options: [
      "A. The radiator is mounted as exhaust at the top; hot air from the case interior is passing through the radiator before being exhausted, reducing thermal delta and causing elevated CPU temperatures",
      "B. The AIO pump head is not making full contact with the CPU IHS due to an air pocket in the cooling loop caused by incorrect installation orientation; the pump head should be at the highest point in the loop, not the CPU",
      "C. The AIO cooling loop contains an air bubble trapped in the pump head due to the radiator being mounted at the top while the pump head is at the bottom; the air bubble is insulating the cold plate from coolant flow, dramatically reducing heat transfer",
      "D. The three 120mm fans are configured as intake rather than push-through configuration on the radiator, causing hot exhaust air to recirculate through the radiator",
    ],
    correct_answer: "C",
    explanation:
      "This is a well-documented AIO installation issue. When the radiator is mounted at the top (highest point in the loop) and the pump head is mounted on the CPU (lower point), air bubbles naturally migrate upward to the highest point — the radiator. However, in many AIO designs, the pump head cold plate cavity is where bubbles accumulate when the pump head is the lowest point and the loop isn't fully bled. If a large air bubble sits in the pump head over the cold plate, coolant flows around it but not through the contact surface, creating an insulating air gap. The fix is to tilt the system, burp the loop by gently tilting the radiator, and ensure the radiator fill port (if accessible) is at the highest point during operation to keep air in the radiator rather than the pump head.",
    keywords: [
      "AIO",
      "air bubble",
      "pump head",
      "radiator",
      "cold plate",
      "thermal",
      "coolant",
    ],
    estimated_time: 100,
  },

  {
    id: 7,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is upgrading storage in a workstation running Windows 11 Pro. The existing configuration has a 500GB Samsung 980 Pro NVMe SSD (PCIe Gen 4 x4) in M.2 slot 1, containing the OS. The technician installs a 2TB Samsung 990 Pro NVMe SSD (PCIe Gen 4 x4) in M.2 slot 2. After installation the BIOS detects both drives. The technician intends to use the new drive for data storage. In Windows Disk Management, the 2TB drive appears as 'Unknown' with a single 2TB unallocated region, and the drive is listed as 'Not Initialized'. Attempting to initialize the disk presents two partition style options. For a data drive that may be used to store individual files larger than 4GB and that must be bootable from a UEFI system if needed, which partition style and file system combination is correct?",
    simplified_text:
      "New 2TB drive shows as uninitialized. Need to support files over 4GB and potential UEFI booting. What partition style and file system to use?",
    options: [
      "A. MBR partition style with NTFS file system — MBR supports up to 2TB and NTFS handles files over 4GB",
      "B. GPT partition style with NTFS file system — GPT supports drives over 2TB, supports UEFI booting, and NTFS supports individual files larger than 4GB with no practical limit",
      "C. GPT partition style with exFAT file system — exFAT is required for drives over 2TB and supports UEFI boot environments",
      "D. MBR partition style with exFAT file system — exFAT removes the 4GB file size limit that NTFS imposes on MBR-partitioned drives",
    ],
    correct_answer: "B",
    explanation:
      "GPT (GUID Partition Table) is the correct choice for drives over 2TB and for UEFI-bootable drives. MBR has a hard 2TB partition limit and does not natively support UEFI boot (it uses legacy BIOS boot). The file system choice should be NTFS for Windows data drives because NTFS supports files far larger than 4GB (the 4GB limit is an FAT32 limitation, not NTFS), supports permissions, encryption, compression, journaling, and Windows system features. exFAT is designed for removable media and cross-platform compatibility but lacks journaling, does not support UEFI booting natively, and is not recommended for internal Windows data drives. GPT + NTFS is the correct combination.",
    keywords: [
      "GPT",
      "MBR",
      "NTFS",
      "partition style",
      "UEFI",
      "2TB",
      "file system",
      "initialization",
    ],
    estimated_time: 85,
  },

  {
    id: 8,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician receives a ticket: a graphics workstation used for 3D rendering has begun producing visual artifacts — specifically, random single-pixel color errors scattered across the display during GPU-accelerated rendering workloads. The artifacts do not appear on the desktop or during video playback. The GPU is an NVIDIA RTX 4090 with 24GB GDDR6X VRAM. GPU-Z reports the VRAM operating at stock frequencies. The GPU has a custom water block installed. GPU core temperature logs show a peak of 61°C under load. VRAM temperature, however, is not reported by GPU-Z on this card. A FurMark stress test produces consistent artifacts within 4 minutes. Running the same FurMark test at 75% power limit produces no artifacts after 20 minutes. Which component is MOST likely causing the artifacts and why?",
    simplified_text:
      "GPU produces pixel artifacts during rendering but not desktop use. Artifacts appear under full load but not at 75% power limit. GPU core temp is fine. What is failing?",
    options: [
      "A. The GPU's core shader processors are failing under sustained ALU load; reducing the power limit lowers clock speeds and prevents the failing shader cores from reaching the operating frequency at which errors occur",
      "B. The GDDR6X VRAM modules on the RTX 4090 are overheating because the custom water block cools the GPU die but leaves the VRAM chips passively cooled or with insufficient thermal pad contact; VRAM thermal throttling and errors manifest as pixel artifacts under full load, and reduced power limit lowers VRAM operating frequency reducing error rate",
      "C. The PCIe x16 slot is providing insufficient power for the RTX 4090 under full load, and the 12VHPWR connector has a loose pin causing voltage drop that manifests as VRAM corruption",
      "D. The NVIDIA driver is corrupted and incorrectly scheduling CUDA cores causing memory addressing errors that produce pixel artifacts exclusively during GPU-compute workloads",
    ],
    correct_answer: "B",
    explanation:
      "This is a documented and critical issue with custom GPU water blocks. The RTX 4090's GDDR6X VRAM chips surround the GPU die and run extremely hot — often 100-110°C at stock under load with the reference cooler's heatspreader. Custom water blocks cool the GPU die excellently, but frequently use generic thermal pads on the VRAM that may have insufficient thickness, conductivity, or coverage. Without adequate VRAM cooling, VRAM temperatures reach 110°C+ causing thermal-induced bit errors that appear as pixel artifacts. The power limit test is diagnostic: at 75% power, the GPU and VRAM clock speeds are reduced, lowering heat output to within the inadequate pad's capacity. The fix is to replace the thermal pads on the VRAM with higher-quality, correctly-sized pads.",
    keywords: [
      "VRAM",
      "GDDR6X",
      "thermal pad",
      "water block",
      "GPU artifacts",
      "RTX 4090",
      "pixel errors",
      "thermal throttle",
    ],
    estimated_time: 105,
  },

  {
    id: 9,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is asked to recommend a storage solution for a database server that must meet the following requirements: sustained random 4K read performance of at least 500,000 IOPS, sustained random 4K write performance of at least 200,000 IOPS, end-to-end data integrity with power loss protection, and a capacity of at least 4TB in a single drive. The server has available PCIe Gen 4 x4 M.2 slots and U.2 ports. The budget allows for enterprise-grade components. Which of the following drive types MOST precisely meets all stated requirements?",
    simplified_text:
      "Database server needs 500K read IOPS, 200K write IOPS, power loss protection, and 4TB capacity. Which drive type is correct?",
    options: [
      "A. A consumer-grade PCIe Gen 4 NVMe SSD in M.2 form factor; consumer drives now exceed 500,000 IOPS read on manufacturer specification sheets and provide adequate write performance",
      "B. A U.2 enterprise NVMe SSD with power loss protection (PLP) capacitors, rated for 500,000+ random 4K read IOPS and 200,000+ write IOPS, available in 4TB capacity with full end-to-end data path integrity",
      "C. A SATA III SSD in 2.5-inch form factor with enterprise firmware; modern SATA SSDs reach 100,000 IOPS read which when combined across two drives in RAID 0 exceeds the 500,000 IOPS requirement",
      "D. A 7200RPM SAS HDD array in RAID 10 configuration; enterprise SAS HDDs provide the power loss protection and end-to-end integrity required for database workloads",
    ],
    correct_answer: "B",
    explanation:
      "Consumer NVMe SSDs (Option A) do not meet the requirements for two reasons: their peak IOPS figures are measured in ideal burst conditions, not sustained workloads, and they lack power loss protection (PLP) capacitors — meaning a power failure during a write can corrupt data. Enterprise U.2 NVMe SSDs are specifically designed for sustained database workloads, include PLP capacitors to flush cache safely during power loss, provide end-to-end data path integrity (T10 DIF/DIX), and are available in 4TB+ capacities with sustained IOPS ratings that meet the requirements. SATA III SSDs max out at ~100K IOPS and are not competitive. SAS HDDs cannot approach 500K IOPS under any RAID configuration.",
    keywords: [
      "enterprise NVMe",
      "U.2",
      "power loss protection",
      "IOPS",
      "database",
      "PLP",
      "end-to-end integrity",
    ],
    estimated_time: 95,
  },

  {
    id: 10,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A desktop technician is troubleshooting a system where the CPU temperature reads 127°C at idle in both the BIOS hardware monitor and third-party software, yet the system runs completely stable with no thermal throttling events logged and no automatic shutdown occurring. The CPU cooler is a high-quality 240mm AIO. The case has excellent airflow. Other temperature sensors (motherboard, SSD, GPU) read normal ambient-adjacent values. Which of the following is the MOST accurate explanation for this reading?",
    simplified_text:
      "CPU shows 127°C at idle but system is perfectly stable with no throttling. All other temps are normal. What is the most likely explanation?",
    options: [
      "A. The AIO cooler's pump has failed and the coolant has reached thermal equilibrium with the CPU, causing actual temperatures of 127°C without triggering protection because the thermal shutdown sensor is also malfunctioning",
      "B. The CPU temperature sensor is reporting a fixed erroneous value of 127°C due to a disconnected, shorted, or failed on-die thermal sensor; the actual CPU temperature is normal as evidenced by the complete absence of thermal throttling, which is enforced by a separate hardware thermal mechanism",
      "C. The thermal interface material between the CPU and AIO cold plate has failed completely, causing genuine 127°C readings; the system has not throttled because Intel's thermal protection is disabled in the BIOS",
      "D. The BIOS is misreporting temperature because the CPU model is not in the supported CPU list for this motherboard revision; a BIOS update will correct the temperature reporting",
    ],
    correct_answer: "B",
    explanation:
      "A CPU genuinely running at 127°C at idle would immediately trigger hardware thermal throttling (which reduces clock speeds dramatically) and within seconds trigger a thermal emergency shutdown — both of which are enforced by hardware circuits independent of the OS. The complete absence of throttling and shutdown, combined with all other sensors reading normally and the system running stably, definitively indicates a faulty temperature sensor reading rather than a real temperature condition. Modern CPUs have multiple thermal sensors; if the primary sensor that reports to software fails or returns a fixed value (127°C or 128°C are common stuck values), the backup hardware thermal protection sensors — which are separate analog circuits — continue to protect the CPU. The CPU is fine; the reported temperature is not.",
    keywords: [
      "CPU temperature",
      "thermal sensor",
      "127°C",
      "thermal throttle",
      "temperature reporting",
      "BIOS",
      "sensor fault",
    ],
    estimated_time: 95,
  },

  {
    id: 11,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is performing a RAM upgrade on a Dell OptiPlex 7090 SFF (Small Form Factor) desktop. The machine currently has one 8GB DDR4-3200 SO-DIMM in slot 1. The customer purchased a second 8GB DDR4-3200 SO-DIMM of a different brand to add to slot 2. After installation the system POSTs successfully and Windows shows 16GB total RAM. However, the CPU-Z utility shows the memory operating in Single Channel mode instead of the expected Dual Channel mode, and the channel bandwidth is 50% of what dual channel would provide. All specifications appear matched: capacity 8GB, speed DDR4-3200, CAS latency CL22. Which of the following MOST precisely explains why dual channel is not active?",
    simplified_text:
      "Added a matching 8GB DDR4-3200 stick to a laptop-style PC. CPU-Z shows single channel not dual channel. Specs look matched. Why?",
    options: [
      "A. Dell OptiPlex 7090 SFF does not support dual channel memory and the two modules are being aggregated in single channel by design",
      "B. Dual channel requires not just matching capacity and speed but also matching sub-timings (tRCD, tRP, tRAS) and potentially the same DRAM chip manufacturer; the new module's different sub-timings or DRAM die vendor prevents the memory controller from activating dual channel mode",
      "C. The BIOS requires an explicit dual channel configuration to be enabled in the Advanced Memory Settings page; by default it operates in single channel for compatibility",
      "D. The two DIMMs are in slot 1 and slot 2 which on the OptiPlex 7090 SFF are on the same memory channel; dual channel would require installing the second module in slot 3 if it existed",
    ],
    correct_answer: "B",
    explanation:
      "Dual channel mode activation on modern Intel and AMD platforms requires the memory controller to successfully train both channels with compatible modules. While capacity and rated speed are the primary requirements, the memory controller also evaluates sub-timings read from the SPD. When two modules from different manufacturers have matching rated speed (DDR4-3200) but different secondary/tertiary timings (tRCD, tRP, tRAS, tRC, tFAW etc.), the memory controller defaults to single channel operation because it cannot guarantee stable dual channel training with mismatched timing profiles. Additionally, different DRAM die manufacturers (Samsung B-die vs Micron E-die vs SK Hynix A-die) have different electrical characteristics that can prevent dual channel synchronization. For guaranteed dual channel, purchase a matched kit (two modules from the same manufacturing batch).",
    keywords: [
      "dual channel",
      "SO-DIMM",
      "DDR4",
      "sub-timings",
      "memory controller",
      "matched kit",
      "single channel",
    ],
    estimated_time: 95,
  },

  {
    id: 12,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a report that a workstation spontaneously reboots with no BSOD, no warning, and no event log entries approximately 45-90 minutes after a cold boot. The reboots do not occur during active use — they exclusively occur when the system is left idle. CPU temperature at idle is 28°C. GPU temperature at idle is 31°C. RAM passes MemTest86 (8 passes). The SSD passes all SMART diagnostics. The PSU is a 12-month-old 850W 80 Plus Gold unit. The technician disables all Windows power management features (sleep, hibernate, display timeout). The idle reboots continue. Which of the following should the technician investigate NEXT?",
    simplified_text:
      "PC reboots after 45-90 minutes of idle only. No BSOD, no logs. All hardware tests pass. Power management disabled. What to check next?",
    options: [
      "A. The CPU is overheating during idle due to incorrect fan curve configuration causing the fan to stop at low temperatures; verify minimum fan speed settings in BIOS",
      "B. Check the BIOS for a hardware-level 'ErP' or 'S5 Maximum Power Savings' setting and power state management timers; some BIOS versions implement a hardware idle timer that triggers a hard reset after a defined period independent of the OS power management settings",
      "C. The RAM is failing under low-temperature idle conditions that MemTest86 cannot replicate; run a memory test while keeping the system at idle temperatures",
      "D. The SSD is entering an aggressive power-saving state that causes the OS storage stack to crash; disable NVMe APST (Autonomous Power State Transition) in Device Manager",
    ],
    correct_answer: "B",
    explanation:
      "The key indicators are: reboots only at idle (not under load), no OS-level logging (ruling out OS or driver causes since the OS would log something before a controlled shutdown), and the issue persists after all Windows power management is disabled. This points to a hardware-level timer rather than an OS-level power state. Many UEFI implementations include ErP (Energy-Related Products) compliance settings, S-state management, and independent hardware power timers that can trigger system resets at the hardware level — bypassing the OS entirely and leaving no event log entries. These settings are separate from Windows power management. The BIOS should be checked for any enabled hardware timers, ErP settings, or advanced power management options that could be firing at the observed intervals.",
    keywords: [
      "idle reboot",
      "ErP",
      "BIOS",
      "power management",
      "hardware timer",
      "S-state",
      "no BSOD",
      "event log",
    ],
    estimated_time: 100,
  },

  {
    id: 13,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is assisting a video editor who reports that Adobe Premiere Pro crashes consistently when exporting 4K H.265 projects longer than 8 minutes using GPU hardware acceleration (NVENC). Projects shorter than 8 minutes export successfully. Exporting the same long project using software encoding (x264/x265 CPU) completes successfully every time. The system has 32GB DDR4 RAM, 70GB free on the OS SSD, an NVIDIA RTX 3070 with 8GB VRAM, and an Intel Core i7-12700K. GPU temperatures peak at 72°C during NVENC encoding — within spec. Which of the following MOST accurately identifies the bottleneck causing the NVENC-specific crash on long exports?",
    simplified_text:
      "GPU encoding crashes on 4K H.265 projects over 8 minutes but CPU encoding always works. GPU temp is fine. What is the bottleneck?",
    options: [
      "A. The RTX 3070's 8GB VRAM is being exhausted by the accumulation of decoded 4K frame buffers and NVENC encoding pipeline data as project duration increases; software encoding uses system RAM which is not subject to the same 8GB constraint",
      "B. The NVENC encoder has a hard session limit of 8 minutes for H.265 4K encoding due to a driver-level timeout protection that terminates encoding sessions exceeding a fixed duration",
      "C. The CPU's integrated graphics are conflicting with the discrete RTX 3070 during long NVENC sessions; disabling the iGPU in Device Manager will resolve the conflict",
      "D. The 70GB free space on the OS SSD is insufficient for the temporary cache files generated by Premiere Pro during a 4K H.265 NVENC export longer than 8 minutes",
    ],
    correct_answer: "A",
    explanation:
      "NVENC hardware encoding holds decoded source frames and encoding pipeline state in VRAM throughout the encoding session. For 4K H.265 (HEVC), each uncompressed 4K frame is approximately 24MB (4096×2160 × 3 bytes per pixel). The NVENC pipeline maintains multiple frames simultaneously for lookahead and B-frame analysis. As project duration increases, the cumulative VRAM allocation for the encoding session grows. At approximately 8 minutes of 4K footage, the 8GB VRAM is exhausted and the encoder crashes. Software encoding (CPU) uses system RAM (32GB available) and has no such constraint. The fix is to reduce the Premiere Pro NVENC lookahead depth, lower the bitrate, reduce resolution, or upgrade to a GPU with 12-16GB VRAM.",
    keywords: [
      "NVENC",
      "VRAM",
      "8GB",
      "4K",
      "H.265",
      "encoding",
      "Premiere Pro",
      "VRAM exhaustion",
    ],
    estimated_time: 100,
  },

  {
    id: 14,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A senior technician is evaluating the power requirements for a new workstation build. The components are: AMD Ryzen Threadripper Pro 5975WX (280W TDP), four NVIDIA RTX 4090 GPUs (450W TDP each), 256GB DDR4 ECC RDIMM (estimated 40W total), two 2TB NVMe SSDs (estimated 12W total), ten 120mm case fans (estimated 15W total), and a professional audio interface via PCIe (estimated 25W total). The system will be used for GPU-accelerated AI training with all four GPUs running at sustained maximum load simultaneously. Which PSU minimum wattage represents the appropriate specification using industry best practice of 20% overhead headroom?",
    simplified_text:
      "Calculate the correct minimum PSU wattage for a Threadripper + 4x RTX 4090 workstation with 20% headroom.",
    options: [
      "A. 2,352W minimum — a 2400W PSU is appropriate",
      "B. 1,962W minimum — a 2000W PSU is appropriate",
      "C. 2,822W minimum — a 3000W PSU is appropriate, or two 1600W PSUs in redundant configuration",
      "D. 1,680W minimum — a 1800W PSU is sufficient because GPU TDP ratings are theoretical maximums rarely reached in practice",
    ],
    correct_answer: "C",
    explanation:
      "Component power totals: Threadripper Pro 5975WX = 280W, four RTX 4090s = 4×450W = 1,800W, DDR4 ECC = 40W, NVMe SSDs = 12W, fans = 15W, PCIe audio = 25W. Total = 280+1800+40+12+15+25 = 2,172W. Applying 20% overhead headroom: 2,172 × 1.20 = 2,606W minimum. A 3000W PSU (closest standard tier above 2,606W) is appropriate. Note that during AI training workloads, all four RTX 4090s can sustain their full 450W TDP simultaneously — option D's assumption about TDP being theoretical is incorrect for GPU compute workloads where power delivery is near-constant. Option A's 2,352W calculation uses insufficient headroom. Many professional builds use dual 1600W server-grade PSUs for redundancy.",
    keywords: [
      "PSU",
      "wattage",
      "TDP",
      "RTX 4090",
      "Threadripper",
      "power calculation",
      "headroom",
      "AI training",
    ],
    estimated_time: 90,
  },

  {
    id: 15,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician must install a PCIe Gen 5 x16 GPU into a workstation motherboard that only has PCIe Gen 4 x16 slots. The GPU manufacturer's specifications state the card requires PCIe Gen 5 x16 for maximum performance. The technician installs the GPU into the PCIe Gen 4 x16 slot. Which of the following MOST accurately describes the outcome?",
    simplified_text:
      "PCIe Gen 5 GPU installed in a Gen 4 slot. What actually happens?",
    options: [
      "A. The GPU will not function at all; PCIe Gen 5 GPUs include a hardware interlock that prevents operation in Gen 4 slots to protect the GPU from signal integrity damage",
      "B. The GPU will function with full compatibility through PCIe backward compatibility, operating at PCIe Gen 4 x16 speeds (approximately 64 GB/s bidirectional) instead of Gen 5 x16 (approximately 128 GB/s); real-world gaming and most workloads will show minimal performance difference",
      "C. The GPU will function but the PCIe slot will permanently degrade to Gen 3 speeds because the Gen 5 card's higher voltage requirements damage the Gen 4 slot's signal conditioning circuits",
      "D. The GPU will operate at PCIe Gen 5 x8 speeds automatically because the slot will negotiate the fastest mutually supported lane configuration",
    ],
    correct_answer: "B",
    explanation:
      "PCIe is fully backward and forward compatible. A PCIe Gen 5 device installed in a Gen 4 slot negotiates to the highest mutually supported speed — Gen 4 — and operates correctly at Gen 4 bandwidth. PCIe Gen 4 x16 provides 64 GB/s bidirectional bandwidth, while Gen 5 x16 provides 128 GB/s. For current GPU workloads (gaming, rendering, even most AI inference), the PCIe bandwidth is not typically the bottleneck — the GPU's internal compute and VRAM bandwidth are. Benchmarks consistently show less than 1-3% performance difference between Gen 4 and Gen 5 for most GPU workloads. The GPU will install, boot, and function normally. There is no voltage incompatibility or permanent damage from this configuration.",
    keywords: [
      "PCIe Gen 5",
      "PCIe Gen 4",
      "backward compatibility",
      "bandwidth",
      "GPU",
      "slot negotiation",
    ],
    estimated_time: 80,
  },

  {
    id: 16,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a laptop whose keyboard has been exhibiting ghost keystrokes — random characters appearing in text fields without the user pressing those keys. The ghost keystrokes are consistent: the same combination of keys (specifically the keys around the 'G', 'H', and 'B' area of the keyboard) ghost-type intermittently. The issue began after the user spilled a small amount of coffee on the keyboard three days ago. The user immediately inverted the laptop and dried it. Testing with an external USB keyboard produces no ghost keystrokes. Which of the following MOST accurately identifies the cause and correct remediation?",
    simplified_text:
      "Laptop keyboard ghosts the same keys near G, H, B after a coffee spill. External keyboard is fine. What is the cause and fix?",
    options: [
      "A. The coffee residue has caused a short circuit in the keyboard membrane or scissor-switch mechanism in the affected key zone; the membrane's conductive traces are bridged by the dried coffee residue causing those key intersections to register as permanently pressed",
      "B. The keyboard controller firmware has been corrupted by the voltage spike from the spill and is generating phantom keystrokes; reflashing the keyboard controller firmware will resolve the issue",
      "C. The laptop's palm rest contains a capacitive touch sensor that was damaged by the coffee spill and is misinterpreting heat from that area of the laptop as keystrokes in the G-H-B region",
      "D. The spilled coffee introduced moisture that affected the system memory, and the ghost keystrokes are actually memory corruption events being interpreted by the keyboard buffer",
    ],
    correct_answer: "A",
    explanation:
      "Coffee contains sugars, minerals, and acids that are conductive when dissolved and remain conductive as a residue after the liquid evaporates. On a laptop keyboard matrix, each key position is defined by the intersection of row and column traces on the membrane. When coffee residue bridges traces at specific row-column intersections in the G-H-B region (which form a contiguous zone on the keyboard matrix), those intersections appear to the keyboard controller as permanently or intermittently closed switches — generating ghost keystrokes for those specific keys. The fact that the same keys ghost consistently (not random keys) confirms a physical trace bridge rather than a controller fault. Remediation requires disassembling the keyboard, cleaning the membrane and key mechanism with isopropyl alcohol 99%, or replacing the keyboard assembly.",
    keywords: [
      "keyboard ghosting",
      "membrane",
      "keyboard matrix",
      "coffee spill",
      "conductive residue",
      "trace bridge",
      "IPA cleaning",
    ],
    estimated_time: 90,
  },

  {
    id: 17,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is asked to replace the display assembly on a Microsoft Surface Pro 8. Upon researching the repair, the technician discovers that Microsoft has implemented a proprietary pairing mechanism between the display assembly and the motherboard. The replacement display is a genuine Microsoft part sourced from a licensed repair facility. After replacing the display and reassembling the device, the display functions correctly for basic operation but the touch input is 10-15mm offset from the actual touch point across the entire screen, and the Surface Pen shows similar offset inaccuracy. Calibration through Windows settings does not correct the offset. Which of the following MOST accurately explains this behavior?",
    simplified_text:
      "Surface Pro 8 display replaced with genuine part but touch and pen are offset by 10-15mm and calibration doesn't fix it. Why?",
    options: [
      "A. The replacement display assembly's digitizer is a slightly different physical size than the original; the 10-15mm offset represents the dimensional difference between the original and replacement panel's active area",
      "B. The display assembly requires a firmware pairing step using the Microsoft Surface Diagnostic Toolkit or Surface UEFI Configurator after physical replacement to register the new display's digitizer calibration data with the motherboard's touch controller; without this step the controller uses the previous display's calibration profile",
      "C. The Windows touch calibration tool only corrects software-level offsets up to 5mm; offsets greater than 5mm require a hardware adjustment of the digitizer's physical alignment within the display bezel",
      "D. The genuine replacement display has a different digitizer controller chip model than the original, requiring a driver update that Microsoft has not yet released for this configuration",
    ],
    correct_answer: "B",
    explanation:
      "Microsoft Surface devices implement display-to-motherboard pairing for touch and pen calibration. The digitizer's precise calibration data (which maps the physical touch sensor grid to the screen coordinates) is stored as a paired profile. When a new display assembly is installed — even a genuine Microsoft part — the motherboard's touch controller still holds the calibration profile from the original display. Since no two digitizer assemblies have identical calibration characteristics, using the old profile on a new digitizer produces a systematic offset. The Surface Diagnostic Toolkit or UEFI configurator must be used to run the digitizer calibration pairing procedure, which generates and stores a new calibration profile matching the installed display. This is analogous to iPhone's camera/Face ID pairing requirements.",
    keywords: [
      "Surface Pro",
      "digitizer",
      "touch offset",
      "display pairing",
      "calibration",
      "Surface Diagnostic Toolkit",
      "touch controller",
    ],
    estimated_time: 100,
  },

  {
    id: 18,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is diagnosing a workstation where the BIOS reports a CPU socket temperature of 89°C while the CPU package temperature reports 41°C. Both are measured simultaneously in the BIOS hardware monitor. The CPU is an AMD Ryzen 9 7950X in an AM5 socket on an ASRock X670E motherboard. The CPU cooler is a 360mm AIO with fresh thermal paste. The workstation has been in service for 8 months and runs a continuous computational workload. Which of the following MOST accurately explains the 89°C socket temperature reading?",
    simplified_text:
      "CPU package reads 41°C but the socket temperature reads 89°C simultaneously in BIOS. What explains this discrepancy?",
    options: [
      "A. The AM5 socket has an independent temperature sensor that measures the temperature at the socket itself — between the CPU's land grid array contacts and the motherboard socket pins; this elevated temperature indicates the socket or VRM area beneath the CPU is generating significant heat independent of the CPU die temperature",
      "B. The BIOS is incorrectly reading the socket temperature sensor due to a firmware bug; the actual socket temperature equals the CPU package temperature and the 89°C reading is a false positive that will be corrected in a future BIOS update",
      "C. The 41°C CPU package temperature is the average of multiple on-die sensors and the hottest die is reporting 89°C to the socket temperature sensor; this is normal for the Ryzen 9 7950X which has a 16-core chiplet design with significant inter-chiplet temperature variation",
      "D. The AIO cooler is not cooling the socket area; the 360mm radiator is only cooling the CPU die, and the socket's 89°C reading indicates the LGA contact area is genuinely overheating due to high contact resistance from bent or oxidized socket pins",
    ],
    correct_answer: "A",
    explanation:
      "AMD AM5 motherboards include a dedicated socket temperature sensor (sometimes labeled 'CPU Socket' or 'Motherboard CPU Zone') that is physically located in the socket area of the PCB, separate from the CPU's on-die thermal sensors. This sensor measures PCB temperature in the zone directly under and around the CPU socket, which includes heat from VRM components, current flowing through socket contacts, and conducted heat from the CPU package. For an 8-month continuous workload system, 89°C at the socket area with only 41°C CPU package temperature can indicate: adequate CPU cooling but insufficient VRM or socket-area airflow, or high contact resistance at the LGA pins generating additional heat. This is a real reading that warrants investigation of VRM thermals and socket-area airflow.",
    keywords: [
      "AM5",
      "socket temperature",
      "CPU package",
      "VRM",
      "temperature sensor",
      "Ryzen 9 7950X",
      "LGA",
      "socket sensor",
    ],
    estimated_time: 100,
  },

  {
    id: 19,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is performing a forensic hardware inspection of a seized computer. The system contains a 4TB SATA HDD that was previously used as a data drive. The investigator requires a bitwise clone of the entire drive including all deleted and slack space. The technician must ensure that the cloning process makes absolutely no writes to the source drive. Which hardware device is MANDATORY in this workflow and what does it do?",
    simplified_text:
      "Need to clone a forensic evidence drive without writing a single byte to the original. What hardware device is required?",
    options: [
      "A. A SATA multiplier, which allows multiple drives to share a single SATA port and prevents accidental writes by distributing I/O across multiple targets simultaneously",
      "B. A write blocker (hardware forensic write blocker), which sits between the source drive and the cloning system and intercepts any write commands sent to the source drive, allowing read commands to pass while blocking all write operations at the hardware level",
      "C. A hardware encryption bridge, which encrypts all data passing through it and prevents the forensic workstation from sending unencrypted write commands to the source drive",
      "D. A SATA-to-USB adapter with read-only mode switch; consumer SATA-to-USB adapters include a physical read-only switch that prevents writes when engaged",
    ],
    correct_answer: "B",
    explanation:
      "A forensic hardware write blocker is the industry-standard mandatory device for evidence drive handling. It physically intercepts the command path between the source drive and the forensic workstation. When the OS sends a write command (which can happen automatically — Windows write caches, LNK file updates, NTFS journal updates etc.), the write blocker's hardware logic strips the write command and returns a success acknowledgment to the OS without forwarding the write to the drive. Read commands pass through unmodified, allowing a complete bitwise clone. Software-only write protection (read-only mounting) is not sufficient because OS-level writes can bypass software protections. Consumer SATA-to-USB adapters with switches are not forensically validated devices and cannot be used as evidence in legal proceedings.",
    keywords: [
      "write blocker",
      "forensic",
      "hardware write blocker",
      "bitwise clone",
      "evidence drive",
      "SATA",
      "read-only",
    ],
    estimated_time: 85,
  },

  {
    id: 20,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is assisting with a server deployment where sixteen 2.5-inch hot-swap SAS SSD drives must be installed in a server chassis. The chassis has 24 hot-swap bays connected to a SAS expander backplane. The server uses a single RAID controller card with two internal SAS ports (SFF-8087 connectors), each supporting up to 8 drives via SAS expander. After installing all sixteen drives and configuring a RAID 6 array, the RAID controller's management utility shows only eight drives in the first expander zone and reports the second expander zone as 'degraded — no drives detected.' All physical connections and SAS cables are confirmed correctly seated. Which of the following is the MOST likely cause?",
    simplified_text:
      "RAID controller sees 8 drives but not the other 8. All cables are connected. Second expander zone shows no drives. What is wrong?",
    options: [
      "A. The RAID controller only supports a maximum of 8 drives total regardless of the number of SAS ports; the second port is for redundant path access to the same 8 drives, not additional drives",
      "B. SAS expander zoning is configured to assign all 24 bays to a single expander zone; the second controller port is accessing the same zone as the first port and the 8 drives it shows are the first 8 of the 16 installed",
      "C. The SAS expander backplane's second zone requires independent zone configuration in the expander management utility; by default SAS expanders ship with a single zone configuration, and the second RAID controller port cannot access the second physical bay zone until the expander's zone groups are configured to map the second 8 bays to the second SAS initiator port",
      "D. The second internal SAS port on the RAID controller is a slave port that only activates when the first port's bandwidth is saturated; there is no configuration required and the drives will automatically appear under heavy I/O load",
    ],
    correct_answer: "C",
    explanation:
      "SAS expanders use a zoning mechanism to control which initiator (RAID controller port) can access which target (disk) PHYs. By default, most enterprise SAS expanders ship with a single default zone that allows all initiator ports to access all drive bays, or with no cross-zone access configured. When a RAID controller has two SAS ports connected to the same expander (or two zones of the same expander), the expander's zone configuration must explicitly map which PHY groups (bay sets) are accessible from which initiator PHY. Without this configuration, the second RAID port may see an empty zone. The fix is to use the SAS expander's management utility (typically accessed via a management network port or IPMI) to configure zone groups, mapping bays 9-16 to the second SAS initiator port.",
    keywords: [
      "SAS expander",
      "zoning",
      "RAID controller",
      "SFF-8087",
      "zone configuration",
      "initiator",
      "PHY",
      "backplane",
    ],
    estimated_time: 105,
  },

  {
    id: 21,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is replacing the CMOS battery on a server that has been running continuously for 6 years. The battery is a CR2032 coin cell. After replacing the battery, the server is powered on and the BIOS correctly retains the date and time. However, the BIOS generates a POST alert: 'Configuration changed — Load Setup Defaults?' The technician loads the defaults and the server boots Windows Server, but the iDRAC/BMC management controller reports a critical alert: 'iDRAC network configuration lost.' Additionally, two of the server's storage volumes that were previously shown as 'Online' in the RAID controller are now showing as 'Foreign.' Which of the following explains ALL of these events?",
    simplified_text:
      "After CMOS battery replacement on a server, RAID volumes show as Foreign and iDRAC config is lost. Why did all of this happen?",
    options: [
      "A. Replacing the CMOS battery while the server has power flowing through standby rails caused a brief voltage spike that corrupted the RAID controller's NVRAM and the iDRAC's non-volatile configuration storage",
      "B. The CMOS battery powers not only the real-time clock but also the CMOS/NVRAM that stores BIOS settings, RAID controller configuration cache, and sometimes BMC/iDRAC network settings; replacing the battery cleared all NVRAM-stored configurations simultaneously; RAID volumes showing as Foreign is because the RAID controller lost its in-memory configuration and the volumes appear as unknown external arrays",
      "C. The server's RAID controller stores its configuration exclusively in the CMOS and the six-year-old battery failure had already caused silent configuration corruption before the replacement; the Foreign volumes existed before the battery was changed",
      "D. Loading BIOS defaults after the battery replacement reset a BIOS setting that controls whether the RAID controller operates in AHCI or RAID mode; changing this setting caused the OS to lose access to the RAID volumes which then appear as Foreign in the RAID controller utility",
    ],
    correct_answer: "B",
    explanation:
      "In many enterprise server platforms (particularly Dell PowerEdge), the CMOS/NVRAM stores not only BIOS settings but also a cache of the RAID controller configuration and sometimes the BMC/iDRAC network configuration. When the CMOS battery is removed (or depleted), all NVRAM-stored data is lost simultaneously. The RAID controller's cached configuration loss causes it to see the existing RAID volumes as 'Foreign' (unrecognized external arrays from an unknown controller configuration). The iDRAC loses its IP address and network settings. The fix for Foreign volumes is to import the Foreign configuration in the RAID controller utility — the data is intact on the drives; only the controller's recognition of the array configuration was lost.",
    keywords: [
      "CMOS battery",
      "NVRAM",
      "RAID Foreign",
      "iDRAC",
      "BMC",
      "configuration lost",
      "CMOS",
      "server",
    ],
    estimated_time: 100,
  },

  {
    id: 22,
    type: "MCQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A workstation technician is upgrading a workstation from a consumer-grade graphics card to a professional Quadro/RTX A-series workstation GPU. The professional GPU requires a 6-pin PCIe power connector from the PSU. The PSU has only 8-pin PCIe connectors available. The technician has an 8-pin to 6-pin PCIe adapter cable in their toolkit. Before using the adapter, which of the following considerations is MOST technically important?",
    simplified_text:
      "PSU only has 8-pin PCIe connectors but new workstation GPU needs a 6-pin. Have an adapter. What is most important to verify?",
    options: [
      "A. The adapter should never be used; professional workstation GPUs require dedicated 6-pin connectors from the PSU and using an 8-pin to 6-pin adapter will immediately damage the GPU",
      "B. Verify that the 8-pin connector from the PSU is a PCIe 8-pin (6+2 pin) connector, not a CPU EPS 8-pin connector; both are 8-pin but wired differently and connecting a CPU EPS 8-pin connector to a PCIe 6-pin GPU adapter will deliver incorrect voltages and potentially damage the GPU",
      "C. The adapter requires a firmware update to the GPU before use; professional workstation GPUs detect adapter usage through a pin sensing circuit and disable certain performance features when an adapter is detected",
      "D. Verify that the 8-pin PCIe connector's cable gauge is at least 18 AWG; the adapter will cause excessive voltage drop if the cable is thinner than 18 AWG, triggering the GPU's under-voltage protection",
    ],
    correct_answer: "B",
    explanation:
      "This is a critical safety consideration. PCIe 8-pin (6+2) power connectors and CPU/EPS 8-pin connectors are physically similar and can be confused, but they have completely different pinouts and voltage configurations. A PCIe 8-pin delivers 12V on specific pins with ground returns on others. A CPU EPS 8-pin delivers 12V on all 8 pins (for CPU VRM) with a different ground pattern. If a CPU EPS 8-pin is accidentally connected to a PCIe 6-pin GPU adapter, the GPU receives an incorrect voltage configuration that can destroy the power delivery circuitry of the GPU and potentially the PSU. Always verify the connector label on the PSU cable (PCIe vs CPU/EPS) before using any adapter.",
    keywords: [
      "PCIe 8-pin",
      "EPS 8-pin",
      "CPU power",
      "GPU power",
      "adapter",
      "pinout",
      "voltage",
      "connector",
    ],
    estimated_time: 90,
  },

  /* ==========================================
   NETWORKING  (MCQ 23–40)
   ========================================== */
  {
    id: 23,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network technician receives an alert that a critical application server at 10.100.20.50 has become unreachable from all workstations in the 10.100.20.0/24 subnet. The technician confirms the server's NIC is active, its IP configuration is correct, and it can ping its own loopback (127.0.0.1) successfully. The server cannot ping its own assigned IP address (10.100.20.50) when pinging from the server itself. The server can ping the default gateway (10.100.20.1). Workstations cannot ping 10.100.20.50 but can ping each other and the gateway. A Wireshark capture on a workstation shows ARP requests for 10.100.20.50 being sent but no ARP replies received. Which of the following MOST precisely identifies the fault?",
    simplified_text:
      "Server is up, can ping gateway, but cannot be pinged from workstations. ARP requests for the server get no reply. What is the fault?",
    options: [
      "A. The server's host-based firewall is blocking ICMP echo requests from the subnet while allowing traffic to the gateway's IP because the gateway is in the server's firewall trusted zone",
      "B. The server's NIC driver has a fault causing it to process outbound traffic normally but drop inbound frames at the driver layer before they reach the OS network stack, preventing ARP reply generation",
      "C. A static ARP entry on the network switch has mapped 10.100.20.50 to an incorrect or stale MAC address, causing the switch to forward ARP requests to the wrong port while the server never receives them to reply",
      "D. The server's IP address 10.100.20.50 is experiencing an IP conflict with another device on the subnet; the conflicting device is not responding to ARP (powered off or NIC failed) causing the ARP table on all workstations to be empty for that IP",
    ],
    correct_answer: "C",
    explanation:
      "The diagnostic evidence: server can ping gateway (so its NIC sends and receives traffic), ARP requests leave workstations but no ARP reply is ever received, and the server cannot ping its own IP. The last point is key — when a host pings its own IP, the OS generates an ARP request for itself (to verify no IP conflict) and then sends the ICMP packet. If the switch has a static or stale ARP cache entry mapping 10.100.20.50 to an incorrect MAC/port, the switch forwards ARP requests to the wrong destination port — the server never receives the ARP request and therefore never generates a reply. Clearing the switch's ARP table for that entry and flushing the MAC address table for the affected port resolves the issue.",
    keywords: [
      "ARP",
      "static ARP",
      "MAC address",
      "switch",
      "ARP reply",
      "IP conflict",
      "ARP table",
    ],
    estimated_time: 105,
  },

  {
    id: 24,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A security engineer is reviewing network traffic logs and identifies the following pattern: a workstation at 10.0.5.22 sends DNS queries at exactly 30-second intervals to 198.51.100.200 (an external IP not in the corporate DNS server list). Each query requests a TXT record for a subdomain formatted as [16-character random hex string].updates.legitlookingdomain.com. The DNS responses average 480 bytes and contain TXT records with Base64-encoded content. The workstation's outbound web traffic, email, and other application traffic appear completely normal. The security team confirms 198.51.100.200 is not a registered DNS server for the organization. Which of the following MOST accurately describes this traffic pattern?",
    simplified_text:
      "Workstation sends DNS TXT queries every 30 seconds to unauthorized server with random hex subdomains and receives large Base64 responses. What is this?",
    options: [
      "A. The workstation is running a legitimate DNS-based content delivery verification service that checks the integrity of cached web content at 30-second intervals",
      "B. The workstation is compromised and is using DNS tunneling for command-and-control (C2) communication; the random hex subdomains prevent DNS caching and act as unique session identifiers; Base64-encoded TXT responses carry C2 commands or exfiltrated data encoded to appear as legitimate DNS content",
      "C. The workstation's DNS client is experiencing a resolver failure and is sending repeated queries for the same record, with the hex subdomains representing the DNS transaction IDs in the query labels",
      "D. The corporate SIEM is flagging a legitimate DNS-over-HTTPS fallback mechanism; when the corporate DNS server is slow, the workstation falls back to a secondary DNS resolver at 198.51.100.200 which is a contracted DNS provider",
    ],
    correct_answer: "B",
    explanation:
      "This traffic exhibits every characteristic indicator of DNS tunneling for C2 communication: fixed 30-second intervals (beacon timing), random hex subdomains (preventing caching and providing unique session IDs), TXT record type (supports the largest DNS payload), Base64 encoding (obfuscates binary payloads as printable text), queries to an unauthorized external resolver (bypassing corporate DNS monitoring), and normal appearance of all other traffic (malware specifically avoids other detection vectors). DNS tunneling is a mature technique used by threat actors because DNS traffic on UDP 53 is frequently allowed through firewalls without deep packet inspection. Immediate response: isolate the workstation, conduct forensic investigation, and block all DNS traffic except to authorized corporate resolvers at the perimeter.",
    keywords: [
      "DNS tunneling",
      "C2",
      "command and control",
      "TXT record",
      "Base64",
      "beacon",
      "malware",
      "hex subdomain",
    ],
    estimated_time: 100,
  },

  {
    id: 25,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network administrator is troubleshooting intermittent connectivity loss affecting approximately 30% of users on a specific floor. The floor's access switch connects to the distribution switch via a fiber uplink. The connectivity losses last 30-45 seconds and occur 3-6 times per day with no predictable schedule. During a loss event, users on the floor lose access to all network resources. Users on other floors are unaffected. The access switch's uplink port shows link UP throughout all events. Interface error counters on the uplink port show zero input errors, zero output errors, and zero CRC errors. The access switch logs show MAC address table flushes coinciding with each event. Which of the following MOST precisely identifies the root cause?",
    simplified_text:
      "Floor network drops every few hours for 30-45 seconds. Uplink shows no errors. MAC table flushes happen at each event. What is causing this?",
    options: [
      "A. The fiber optic cable between the access and distribution switch has a micro-bend causing intermittent signal attenuation that drops below the receiver's sensitivity threshold; the lack of CRC errors is because the link drops completely rather than corrupting frames",
      "B. A Spanning Tree Protocol topology change is being triggered by an unstable device or an improperly configured PortFast-less access port on the floor; each topology change causes the MAC address table to be flushed (as shown in logs), requiring all devices to re-learn paths and causing temporary connectivity loss",
      "C. The access switch's CPU is overloading during peak usage periods, causing it to drop frames destined for the management VLAN and flushing the MAC table as a failsafe mechanism",
      "D. DHCP lease exhaustion is occurring on the floor's subnet; when the DHCP pool is depleted, devices with expiring leases lose connectivity simultaneously causing the observed pattern",
    ],
    correct_answer: "B",
    explanation:
      "MAC address table flushes are the defining clue. In 802.1D STP, when a Topology Change Notification (TCN) is received, the switch flushes its MAC address table (or reduces aging timers dramatically) so all devices must relearn their paths. During this relearning phase, unknown unicast traffic is flooded causing congestion and temporary connectivity loss for 30-45 seconds — exactly matching the observation. TCNs are generated when an access port transitions up/down (a device connecting/disconnecting, a phone being picked up, a hub cycling). Without PortFast on access ports, every device plugging in generates a TCN that propagates to the root bridge and back, triggering network-wide MAC table flushes. The fix is to enable PortFast on all end-device access ports and enable BPDU Guard to prevent rogue switch connections.",
    keywords: [
      "STP",
      "topology change",
      "TCN",
      "MAC table flush",
      "PortFast",
      "BPDU Guard",
      "spanning tree",
      "802.1D",
    ],
    estimated_time: 105,
  },

  {
    id: 26,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer needs to segment a corporate network to separate IoT devices from the production network and a guest WiFi network from both. The engineer has a single Layer 2 managed switch, a router capable of inter-VLAN routing, and a wireless access point supporting multiple SSIDs. The three VLANs required are: VLAN 10 (Production — 192.168.10.0/24), VLAN 20 (IoT — 192.168.20.0/24), and VLAN 30 (Guest — 192.168.30.0/24). The guest VLAN must have internet access but zero access to VLAN 10 or VLAN 20. IoT devices must reach the internet but must not initiate connections to VLAN 10. Production must reach IoT and internet but not be reachable from the Guest VLAN. What is the MINIMUM correct configuration set?",
    simplified_text:
      "Need VLANs for Production, IoT, and Guest with specific access rules between them. What is the minimum correct config?",
    options: [
      "A. Configure three VLANs on the switch, set all ports to access mode on their respective VLANs, configure the router uplink as three separate physical interfaces one per VLAN, and use ACLs on the router to enforce the access policies",
      "B. Configure three VLANs on the switch, configure the router uplink port as a trunk port carrying VLANs 10/20/30, configure the AP trunk port carrying VLANs 20/30 with SSIDs mapped to respective VLANs, configure router-on-a-stick subinterfaces for each VLAN, and apply ACLs on the router: permit VLAN 10 to VLAN 20 initiated from VLAN 10, deny VLAN 20 to VLAN 10, deny VLAN 30 to VLAN 10 and VLAN 20, permit all to internet",
      "C. Configure three separate physical switches one per VLAN and connect each to a separate router interface; VLANs provide insufficient isolation for IoT and guest separation",
      "D. Configure VLANs on the switch and enable private VLAN functionality to create isolated secondary VLANs under the production primary VLAN; private VLANs automatically enforce the described access policies without requiring ACLs",
    ],
    correct_answer: "B",
    explanation:
      "Option B describes the correct minimal configuration using router-on-a-stick (single trunk to router with subinterfaces) — the minimum hardware approach. The trunk port carries all VLANs, subinterfaces handle inter-VLAN routing, and ACLs enforce the access policies: VLAN 10 can initiate to VLAN 20 (production managing IoT), VLAN 20 cannot initiate to VLAN 10, VLAN 30 cannot reach VLAN 10 or 20 at all. The AP trunk carries VLANs 20 and 30 (IoT and Guest SSIDs). This achieves the requirements with a single switch, single router, and single AP. Option A requires three physical router interfaces — not minimum. Option C over-engineers with three switches. Option D is incorrect — private VLANs operate within a single VLAN and don't implement the cross-VLAN policies described.",
    keywords: [
      "VLAN",
      "router-on-a-stick",
      "ACL",
      "trunk",
      "inter-VLAN routing",
      "subinterface",
      "IoT segmentation",
      "guest VLAN",
    ],
    estimated_time: 105,
  },

  {
    id: 27,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician receives a complaint that an office's internet connection speed has dropped from a contracted 1Gbps symmetric fiber connection to approximately 100Mbps as measured by multiple speed tests from different workstations. The ISP confirms no throttling or issues on their side up to the customer's demarcation point. The technician measures the speed at the demarc: 1Gbps confirmed. The perimeter firewall shows 1Gbps WAN throughput capacity and CPU utilization at 12%. The LAN side of the firewall connects to the core switch via a 1Gbps RJ45 port. All workstations connect to the core switch via 1Gbps ports and show link speed as 1000Mbps Full Duplex. Speed tests from any workstation max out at 100Mbps. Which of the following is the MOST likely cause?",
    simplified_text:
      "Internet speed is 1Gbps at the ISP demarcation point but only 100Mbps reaches workstations. Firewall and switches all show 1Gbps. What is wrong?",
    options: [
      "A. The core switch is misconfigured to operate at 100Mbps on all ports despite showing 1000Mbps in the interface status; the switch firmware displays negotiated speed incorrectly",
      "B. The Ethernet cable between the firewall and the core switch has only 2 of the 4 wire pairs correctly terminated; a cable with only 2 pairs active achieves 100Mbps Fast Ethernet but fails to maintain Gigabit Ethernet which requires all 4 pairs, causing the link to auto-negotiate down to 100Mbps while still reporting as 1000Mbps due to a driver display bug",
      "C. The cable between the firewall's LAN port and the core switch uplink is a Cat5e or lower cable with one or more wire pairs damaged or improperly terminated, causing the link to physically operate at 100Mbps (2-pair) while the interface status shows 1000Mbps because the link light remained active; alternatively the firewall's LAN port may have a failed Gbps transceiver and is operating at 100Mbps",
      "D. The internet speed test servers are geographically distant and the 100Mbps result reflects WAN path latency and TCP congestion window limitations rather than local network speed",
    ],
    correct_answer: "C",
    explanation:
      "The 1Gbps demarc speed, 1Gbps firewall capacity with low CPU, and all workstations showing 1000Mbps link — yet all workstations max at 100Mbps — identifies the bottleneck as a single shared choke point between the ISP connection and the workstations. The only shared infrastructure element that workstation traffic must traverse is the firewall-to-core-switch link. If this single cable has a wiring fault (only 2 active pairs instead of 4, damaged pair, or faulty termination), the physical layer auto-negotiation falls back to 100Mbps Fast Ethernet (which uses only 2 pairs), but in some configurations the interface may still display the previously negotiated or expected 1000Mbps speed. Replacing the cable between the firewall and core switch resolves the issue. This should be verified by testing the cable with a cable certifier.",
    keywords: [
      "cable",
      "Cat5e",
      "wire pairs",
      "auto-negotiation",
      "100Mbps",
      "1Gbps",
      "bottleneck",
      "firewall",
    ],
    estimated_time: 100,
  },

  {
    id: 28,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer is designing a wireless network for a 40,000 square foot open-plan warehouse. The warehouse has metal racking to a height of 12 feet, concrete floors, and frequent forklift traffic. The network must support 80 handheld barcode scanners operating simultaneously, each requiring guaranteed minimum throughput of 5Mbps for real-time inventory database queries, with seamless roaming throughout the facility. Which of the following design decisions is MOST critical to achieving the stated requirements?",
    simplified_text:
      "Design a Wi-Fi network for a metal-racked warehouse with 80 scanners needing 5Mbps each and seamless roaming. What is the most critical design decision?",
    options: [
      "A. Deploy 802.11ac (Wi-Fi 5) access points using the 2.4GHz band exclusively to maximize range and penetration through the metal racking in the warehouse environment",
      "B. Deploy 802.11ax (Wi-Fi 6) access points using OFDMA on both 2.4GHz and 5GHz bands with a Wireless LAN Controller for centralized management, BSS Coloring for interference mitigation, proper channel planning, and strategic AP placement verified by a pre-deployment RF survey to ensure complete coverage accounting for metal racking attenuation and multipath effects",
      "C. Deploy a single high-power 802.11ac AP at the center of the warehouse on a 30-foot mast to provide omnidirectional coverage to all 80 scanners; a single AP eliminates roaming complexity",
      "D. Deploy 802.11n (Wi-Fi 4) APs using the 5GHz band at maximum transmit power to overcome metal racking interference; Wi-Fi 4's lower modulation scheme is more resilient to multipath interference than newer standards",
    ],
    correct_answer: "B",
    explanation:
      "This is a complex enterprise wireless design question. 80 devices × 5Mbps = 400Mbps total guaranteed throughput minimum across the facility. Metal racking creates severe multipath and RF attenuation. Key design decisions: Wi-Fi 6 (802.11ax) with OFDMA is specifically designed for dense IoT/device deployments — OFDMA allows multiple devices to share a channel simultaneously unlike OFDM (one device at a time per channel). BSS Coloring reduces co-channel interference in dense deployments. A WLC enables fast secure roaming (802.11r) for seamless handoffs as forklifts move. A pre-deployment RF survey is mandatory in metal-heavy environments because theoretical coverage planning is unreliable with metal multipath. 2.4GHz exclusively (Option A) has insufficient bandwidth and channel capacity for 80 simultaneous devices. A single AP (Option C) cannot provide 400Mbps guaranteed throughput or seamless roaming.",
    keywords: [
      "Wi-Fi 6",
      "802.11ax",
      "OFDMA",
      "WLC",
      "BSS Coloring",
      "RF survey",
      "warehouse",
      "roaming",
      "802.11r",
    ],
    estimated_time: 105,
  },

  {
    id: 29,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "An administrator is reviewing a firewall rule set and finds the following rules applied in order: Rule 1: Permit TCP from 10.0.0.0/8 to ANY port 443. Rule 2: Deny TCP from 10.0.1.0/24 to 192.168.50.100 port 443. Rule 3: Permit TCP from ANY to ANY port 80. Rule 4: Deny ANY to ANY. A workstation at 10.0.1.55 attempts to connect to 192.168.50.100 on port 443. Which rule is applied and what is the outcome?",
    simplified_text:
      "Firewall rules are processed in order. Workstation 10.0.1.55 tries to reach 192.168.50.100 on port 443. Which rule applies?",
    options: [
      "A. Rule 2 applies — the connection is denied because 10.0.1.55 is in the 10.0.1.0/24 subnet and the destination matches 192.168.50.100 on port 443",
      "B. Rule 1 applies — the connection is permitted because 10.0.1.55 falls within the 10.0.0.0/8 supernet which is matched before the more specific Rule 2 is evaluated",
      "C. Rule 4 applies — all rules above 4 have implicit conditions that the session table does not satisfy for this connection, causing it to fall through to the default deny",
      "D. Rule 3 applies — port 443 matches port 80's rule because both are encrypted web protocols and the firewall treats them equivalently",
    ],
    correct_answer: "B",
    explanation:
      "Firewall rules are evaluated top-down and the FIRST matching rule is applied — subsequent rules are not evaluated. Rule 1 permits TCP from 10.0.0.0/8 (which includes ALL addresses from 10.0.0.0 through 10.255.255.255) to ANY destination on port 443. The workstation 10.0.1.55 is within 10.0.0.0/8. The destination 192.168.50.100 matches 'ANY'. Port 443 matches port 443. Rule 1 is a match — the connection is PERMITTED. Rule 2 is never evaluated because Rule 1 already matched. This is a classic firewall misconfiguration: the intended deny rule (Rule 2) is shadowed by a broader permit rule (Rule 1) above it. The administrator intended Rule 2 to override Rule 1 for the specific subnet — but firewall rule order means Rule 1 wins. The fix is to move Rule 2 above Rule 1.",
    keywords: [
      "firewall rules",
      "rule order",
      "top-down",
      "10.0.0.0/8",
      "first match",
      "ACL",
      "rule shadowing",
    ],
    estimated_time: 90,
  },

  {
    id: 30,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a Windows workstation that cannot access any network resources. Running ipconfig /all shows IP address 169.254.45.100, subnet mask 255.255.0.0, no default gateway, and no DNS servers. The NIC shows as active in Device Manager with no warning flags. The physical network cable is connected and the switch port shows link active. Pinging 127.0.0.1 succeeds. Pinging 169.254.45.100 (own address) succeeds. The technician runs ipconfig /release followed by ipconfig /renew — the renew command hangs for 60 seconds and then returns 'Unable to contact your DHCP server.' Which of the following represents the MOST systematic next diagnostic step?",
    simplified_text:
      "PC has APIPA 169.254 address and DHCP renewal fails. NIC is active. Cable is connected. What is the most systematic next step?",
    options: [
      "A. Immediately replace the network cable with a known-good cable because APIPA always indicates a physical layer fault",
      "B. Run nslookup to test DNS resolution; if DNS fails it confirms the DHCP server is offline and the network administrator should be contacted",
      "C. Set a static IP address in the same subnet as other workstations and test connectivity; if connectivity is restored, DHCP server failure is confirmed and the DHCP server needs to be restarted",
      "D. Systematically test Layer by Layer: verify physical layer by checking link lights and trying a different cable and switch port; verify Layer 2 by checking if another device on the same switch port obtains a DHCP address; verify Layer 3 by checking if the DHCP server is reachable and has available leases — isolating whether the fault is local (cable, NIC, switch port) or infrastructure (DHCP server)",
    ],
    correct_answer: "D",
    explanation:
      "APIPA (169.254.x.x) means the DHCP client sent DHCP Discover broadcasts but received no DHCP Offer. This can be caused by: (1) physical layer issue preventing the DHCP Discover from reaching the switch — wrong cable, faulty NIC transmitter, switch port in wrong VLAN; (2) Layer 2 issue — switch port not forwarding broadcasts, VLAN misconfiguration; (3) Layer 3/infrastructure — DHCP server down, pool exhausted, relay agent misconfigured. Option D systematically eliminates causes layer by layer. Setting a static IP (Option C) immediately skips physical and Layer 2 diagnosis and could mask the real problem. Replacing the cable immediately (Option A) is a single hypothesis test that misses other possible causes. The link light being active doesn't guarantee full-duplex Layer 2 communication.",
    keywords: [
      "APIPA",
      "169.254",
      "DHCP",
      "OSI",
      "layer-by-layer",
      "DHCP Discover",
      "troubleshooting methodology",
    ],
    estimated_time: 95,
  },

  {
    id: 31,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician is configuring a small business network and needs to implement port security on a Cisco managed switch to limit each access port to a single MAC address, automatically learn the connected device's MAC, and disable the port if an additional device is plugged in. The technician wants the port to remain disabled until manually re-enabled by an administrator. Which switchport security violation mode and MAC learning method should be configured?",
    simplified_text:
      "Configure switch port security to learn one MAC automatically, shut down the port if another device plugs in, and require manual re-enable. What settings are needed?",
    options: [
      "A. Violation mode: restrict; MAC learning: dynamic — restrict drops frames from unknown MACs and logs a violation but keeps the port active, requiring no admin intervention",
      "B. Violation mode: shutdown; MAC learning: sticky — shutdown puts the port into err-disabled state requiring manual 'no shutdown' or errdisable recovery to re-enable; sticky learning automatically records the first connected MAC into the running configuration as a secure address",
      "C. Violation mode: protect; MAC learning: static — protect silently drops frames from unauthorized MACs, and static learning requires the administrator to manually enter each MAC which eliminates the automatic learning requirement",
      "D. Violation mode: shutdown; MAC learning: dynamic — shutdown provides the correct violation action but dynamic learning does not save the learned MAC across reboots, potentially triggering a violation on every boot",
    ],
    correct_answer: "B",
    explanation:
      "The requirements specify: (1) single MAC per port, (2) automatic MAC learning, (3) port disabled on violation, (4) manual re-enable required. Shutdown violation mode puts the port into err-disabled state — the port is completely disabled and requires administrator intervention (shutdown/no shutdown on the port, or errdisable recovery) to restore. Sticky MAC learning automatically learns the first connected MAC address and writes it to the running config (and optionally startup config with 'copy run start') as a secure static address — satisfying the automatic learning requirement while making the learned address persistent. Restrict keeps the port active (fails requirement 3). Protect silently drops (fails requirement 3 and 4). Dynamic learning is not persistent across reboots (fails the automatic learning requirement for a production environment).",
    keywords: [
      "port security",
      "sticky MAC",
      "shutdown",
      "err-disabled",
      "violation mode",
      "switchport security",
      "Cisco",
    ],
    estimated_time: 90,
  },

  {
    id: 32,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network technician is called because two offices connected by a point-to-point fiber link are experiencing intermittent connectivity loss lasting 2-5 seconds, occurring 8-12 times per day. The fiber link uses single-mode fiber with SFP+ transceivers operating at 10GbE. The link distance is 8km. An OTDR test of the fiber confirms no breaks, acceptable attenuation, and splice losses within specification. The switch logs at both ends show the port transitioning down and up with each event. Optical power measurements at both ends show received power within the transceiver's specified sensitivity range. The events correlate with peak business hours (09:00-17:00) and do not occur outside those hours. Which of the following is the MOST likely cause?",
    simplified_text:
      "8km fiber link has brief drops 8-12 times daily only during business hours. OTDR is clean, optical power is fine. What is the most likely cause?",
    options: [
      "A. The fiber cable runs outdoors and thermal expansion during daytime heating causes physical stress on the fiber at connection points, increasing attenuation beyond the transceiver's sensitivity threshold during the day",
      "B. Vibration from HVAC systems or elevator machinery operating during business hours is causing micro-bending of the fiber at junction boxes or conduit bends, intermittently increasing attenuation",
      "C. The 10GbE link is being saturated during peak business hours; the resulting excessive frame errors cause the auto-negotiation process to restart, appearing as link down/up events",
      "D. The SFP+ transceivers at one or both ends are aged and their laser output power is degrading; during peak transmission periods the higher bit error rate triggers the SFP's internal fault detection, causing the transceiver to reset its laser and producing the brief link loss",
    ],
    correct_answer: "A",
    explanation:
      "The critical evidence is time correlation with business hours (daytime) and no events outside those hours. The fiber runs 8km — implying outdoor or long building-to-building runs with significant exposure. Single-mode fiber and outdoor conduits experience thermal expansion during daytime solar heating. As the cable expands, stress accumulates at fixed points (junction boxes, conduit entry points, splice enclosures) causing physical micro-bending. While static OTDR measurements (done at a single temperature) show acceptable loss, the dynamic thermal-expansion-induced stress can push attenuation above the transceiver sensitivity threshold momentarily. This is a documented phenomenon in outdoor long-distance fiber links in climates with significant day/night temperature differentials. The fix involves inspecting outdoor junction boxes and conduit entry points for insufficient slack and proper strain relief.",
    keywords: [
      "single-mode fiber",
      "thermal expansion",
      "SFP+",
      "10GbE",
      "outdoor fiber",
      "attenuation",
      "OTDR",
      "micro-bending",
    ],
    estimated_time: 105,
  },

  {
    id: 33,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician needs to verify the TLS certificate chain for a corporate web server and check whether the certificate will expire within the next 30 days, using only tools available on a standard Windows 10 workstation with no additional software installed. Which command provides the MOST direct way to retrieve and display certificate information for a remote HTTPS server?",
    simplified_text:
      "Need to check TLS certificate expiry on a web server using only built-in Windows 10 tools. What command works?",
    options: [
      "A. ping webserver.corp.com -t — ping with continuous mode retrieves the SSL certificate chain as part of the ICMP response headers when the target is an HTTPS server",
      "B. nslookup webserver.corp.com — nslookup queries the DNS record and retrieves the TLS certificate validity dates embedded in the server's DNS TXT record",
      "C. curl https://webserver.corp.com -v or PowerShell's Invoke-WebRequest -Uri https://webserver.corp.com -Verbose followed by using PowerShell's [System.Net.Http.HttpClient] or Test-NetConnection with certificate parsing — Windows 10 includes curl.exe and PowerShell which can initiate TLS connections and display certificate details",
      "D. tracert webserver.corp.com — tracert probes each hop and retrieves the SSL certificate from the final destination hop",
    ],
    correct_answer: "C",
    explanation:
      "Windows 10 (1803 and later) includes curl.exe natively. Running 'curl https://webserver.corp.com -v' performs a TLS handshake with the server and displays verbose output including the certificate chain, subject, issuer, and validity dates. PowerShell offers even more options: '[System.Net.ServicePointManager]' or '.GetResponse()' methods can retrieve and display certificate properties including expiration dates. Test-NetConnection verifies port connectivity but doesn't display certificate details directly. Neither ping nor tracert interact with TLS/SSL. nslookup queries DNS records only. The browser can also be used (F12 developer tools → Security tab) as an alternative, but curl and PowerShell are the command-line native options.",
    keywords: [
      "TLS certificate",
      "curl",
      "PowerShell",
      "certificate expiry",
      "HTTPS",
      "Windows 10",
      "certificate chain",
    ],
    estimated_time: 85,
  },

  {
    id: 34,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer is implementing 802.1X authentication on a managed switch using EAP-TLS. During testing, a workstation successfully authenticates and is placed in the correct VLAN. However, a network-attached printer in the same physical location fails 802.1X authentication and is denied network access. The printer does not support 802.1X EAP at all. The security policy requires the printer to be placed on VLAN 40 (printer VLAN). Without modifying the printer or installing a proxy, which 802.1X feature should be configured on the printer's switch port to accommodate it?",
    simplified_text:
      "Printer can't do 802.1X EAP. Need it on VLAN 40 without modifying the printer. What switch feature handles this?",
    options: [
      "A. Configure the switch port as an 802.1X uncontrolled port, which bypasses authentication entirely and places the port in the default VLAN",
      "B. Enable MAB (MAC Authentication Bypass) on the switch port; when 802.1X EAP times out because the printer cannot respond, MAB falls back to authenticating the device by its MAC address against a RADIUS database, and the RADIUS server returns a VLAN assignment attribute placing the printer in VLAN 40",
      "C. Configure the switch port as an access port statically assigned to VLAN 40 and disable 802.1X on that port; the printer's MAC address provides sufficient identification",
      "D. Enable 802.1X multi-auth mode on the port; multi-auth mode automatically assigns non-EAP devices to the guest VLAN without requiring RADIUS authentication",
    ],
    correct_answer: "B",
    explanation:
      "MAB (MAC Authentication Bypass) is specifically designed for this scenario — devices that cannot perform 802.1X EAP authentication (printers, IP phones, IoT devices, cameras). When 802.1X is enabled on a port and the connected device does not respond to EAP Identity requests after a timeout period, MAB is triggered. MAB sends the device's MAC address as both the username and password to the RADIUS server. The RADIUS server has the printer's MAC in its database and returns a VLAN assignment attribute (Tunnel-Private-Group-ID = 40), causing the switch to place the port in VLAN 40. This maintains 802.1X infrastructure while accommodating non-EAP devices. Option C (disable 802.1X) removes security controls. Option D's guest VLAN behavior requires explicit configuration and doesn't allow specific VLAN assignment per device.",
    keywords: [
      "MAB",
      "MAC Authentication Bypass",
      "802.1X",
      "RADIUS",
      "VLAN assignment",
      "EAP",
      "printer",
      "non-EAP",
    ],
    estimated_time: 95,
  },

  {
    id: 35,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a corporate laptop that cannot connect to the corporate Wi-Fi network using WPA2-Enterprise with PEAP-MSCHAPv2 authentication. The laptop successfully connects to personal Wi-Fi networks using WPA2-Personal. The network has been working for other laptops all day. The user changed their Active Directory password yesterday. The Wi-Fi connection attempt shows 'Authentication failed' after 8 seconds. The NPS (RADIUS) server event log shows event ID 6273 with reason code 16: 'Authentication failed due to a user credentials mismatch.' Which of the following is the MOST direct cause?",
    simplified_text:
      "Laptop fails WPA2-Enterprise Wi-Fi with PEAP after user changed their AD password yesterday. RADIUS shows credential mismatch. What is the direct cause?",
    options: [
      "A. The WPA2-Enterprise RADIUS certificate on the NPS server has expired and the laptop's 802.1X supplicant is rejecting the server certificate during the TLS tunnel establishment phase of PEAP",
      "B. The Windows 802.1X supplicant has cached the old AD credentials for the Wi-Fi profile; after the password change, the cached credentials no longer match the new AD password and the NPS server correctly rejects them as a credential mismatch",
      "C. The laptop's computer certificate used for machine authentication has expired and the NPS server is rejecting the connection before user credentials are presented",
      "D. The PEAP-MSCHAPv2 protocol does not support recently changed passwords; there is a 24-hour synchronization delay before changed AD passwords are accepted by RADIUS for wireless authentication",
    ],
    correct_answer: "B",
    explanation:
      "PEAP-MSCHAPv2 for Wi-Fi uses Windows credentials (domain username and password). Windows caches Wi-Fi profile credentials. When a user changes their Active Directory password, Windows may continue using the previously cached credentials for Wi-Fi authentication because the Wi-Fi profile stores credentials independently of the domain logon session. The NPS server authenticates against Active Directory in real time and correctly rejects the old cached password, generating event ID 6273 reason code 16 (credential mismatch). The fix is to: right-click the Wi-Fi connection → disconnect, then reconnect and enter the new password when prompted, or delete the Wi-Fi profile and reconnect. There is no 24-hour RADIUS sync delay (Option D is completely false).",
    keywords: [
      "PEAP-MSCHAPv2",
      "WPA2-Enterprise",
      "cached credentials",
      "NPS",
      "RADIUS",
      "AD password",
      "event 6273",
    ],
    estimated_time: 90,
  },

  {
    id: 36,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A company uses a split-DNS architecture where internal hostnames resolve to private RFC 1918 addresses from the internal DNS servers, while the same domain name resolves to public IP addresses from external DNS. A remote employee connects to the corporate VPN and reports that they can reach internal resources by IP address but all hostname-based access fails — for example, connecting to \\\\fileserver.corp.local fails while connecting to \\\\10.50.1.25 (the server's IP) works. The VPN client is configured to split-tunnel. Which of the following is the MOST likely cause?",
    simplified_text:
      "VPN connected user can reach internal IPs but not hostnames. Split-tunnel VPN is configured. What is the most likely cause?",
    options: [
      "A. The corp.local domain suffix is not in the VPN client's split DNS configuration; DNS queries for corp.local are being sent to the user's local ISP DNS server rather than the corporate internal DNS server, which does not know about corp.local private addresses",
      "B. The internal fileserver has its DNS record incorrectly configured with the public IP address instead of the private IP, causing DNS to return a routable but incorrect address",
      "C. The VPN tunnel is using UDP and the internal DNS server requires TCP for corp.local zone transfers; the split-tunnel configuration does not route UDP 53 traffic through the VPN",
      "D. The user's local hosts file has entries overriding corporate DNS for the corp.local domain, causing hostname resolution to fail because the hosts file returns incorrect IP addresses",
    ],
    correct_answer: "A",
    explanation:
      "Split-tunnel VPN routes only traffic destined for corporate subnets through the VPN tunnel — all other traffic (internet) goes via the local connection. DNS queries are typically sent to the DNS server configured on the network adapter. If the VPN client's split DNS configuration does not include the corp.local suffix as a domain requiring resolution via the corporate DNS server, DNS queries for corp.local hostnames are sent via the local internet connection to the ISP's DNS resolver (or a public resolver). Public DNS servers have no knowledge of private RFC 1918 addresses for corp.local and return NXDOMAIN or incorrect records, causing hostname resolution to fail. Direct IP access works because IP routing to internal subnets is correctly tunneled. The fix is to add corp.local to the VPN client's DNS search domains/suffix list or configure DNS split routing.",
    keywords: [
      "split-tunnel VPN",
      "split DNS",
      "corp.local",
      "DNS suffix",
      "hostname resolution",
      "internal DNS",
      "VPN DNS",
    ],
    estimated_time: 95,
  },

  {
    id: 37,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network administrator is reviewing SNMP trap logs and notices repeated 'linkDown' traps from interface Gi0/24 on a distribution switch, followed immediately by 'linkUp' traps — occurring in bursts of 5-8 cycles over 30-second windows, roughly every 4 hours. The port connects to an IP phone providing Power over Ethernet (PoE) to the phone. The switch log shows the port cycling between PoE powered and unpowered states. The phone works normally between cycling events. The switch's PoE budget shows 68% utilization. Which of the following is the MOST likely cause?",
    simplified_text:
      "Switch port connected to a PoE IP phone cycles up and down in bursts every 4 hours. PoE budget is 68%. What is the most likely cause?",
    options: [
      "A. The IP phone is malfunctioning and performing a self-diagnostic reboot cycle every 4 hours as part of its firmware maintenance routine",
      "B. The Ethernet cable between the switch and IP phone has a marginal conductor causing intermittent PoE power delivery interruptions; when PoE power drops below the phone's minimum operating voltage the phone reboots, cycling the link",
      "C. The switch port's PoE detection circuit is classifying the IP phone as a Class 3 device (15.4W) but the phone is actually drawing Class 4 power (30W) during peak operation, causing the PoE controller to cycle power to the port when the power draw exceeds the allocated wattage",
      "D. The distribution switch's PoE power supply is overloading every 4 hours when all PoE devices reach a simultaneous peak draw; the switch reduces PoE output to port Gi0/24 (lowest priority) to protect the power budget",
    ],
    correct_answer: "C",
    explanation:
      "IEEE 802.3af/at PoE classification assigns power budgets to ports based on the device's reported class during the discovery handshake. If the IP phone negotiates as Class 3 (15.4W) but during active calls or heavy processing draws Class 4 levels (30W peak), the switch's per-port PoE controller detects an overpower condition and cycles the port power — cutting PoE to protect the switch's power infrastructure. This produces exactly the observed pattern: intermittent cycling in bursts (during the overpower event), roughly at predictable intervals correlating with usage patterns (every 4 hours could correlate with meeting times or scheduled tasks on the phone). The fix is to configure the switch port for 802.3at (PoE+, 30W) or pre-allocate 30W to that port, or replace the cable if marginal conductors contribute to resistance-induced voltage drop.",
    keywords: [
      "PoE",
      "IEEE 802.3at",
      "PoE classification",
      "port cycling",
      "linkDown",
      "power budget",
      "IP phone",
      "Class 4",
    ],
    estimated_time: 100,
  },

  {
    id: 38,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A technician is configuring NAT on a small office router. The internal network is 192.168.100.0/24. The router's WAN interface has a single public IP: 203.0.113.45. The technician must allow external users on the internet to connect to an internal web server at 192.168.100.80 on TCP port 80 and TCP port 443. The technician must also ensure that internal users can browse the internet using the same single public IP. Which combination of NAT types achieves both requirements?",
    simplified_text:
      "Single public IP needs to both allow inbound web server access on ports 80 and 443 AND allow all internal users internet access. What NAT configuration?",
    options: [
      "A. Configure Static NAT (one-to-one) mapping the public IP 203.0.113.45 to the internal server 192.168.100.80; static NAT automatically handles PAT for all other internal hosts",
      "B. Configure PAT (Port Address Translation / NAT Overload) for all internal hosts to share the public IP for outbound internet access, AND configure two Static Port Forwarding (DNAT) rules: forward external 203.0.113.45:80 to 192.168.100.80:80 and 203.0.113.45:443 to 192.168.100.80:443; this combination allows both inbound server access and outbound internet sharing",
      "C. Configure Dynamic NAT with a pool of one public IP; dynamic NAT automatically handles both inbound and outbound translations using a connection state table",
      "D. Configure one-to-one Static NAT for the web server and a separate PAT pool using a second public IP for internet browsing; a single public IP cannot simultaneously support both static NAT and PAT",
    ],
    correct_answer: "B",
    explanation:
      "A single public IP can support both inbound port forwarding and outbound PAT simultaneously — this is the standard SOHO router configuration. PAT (also called NAT Overload) allows all internal hosts to share the single public IP for outbound connections by tracking sessions using port numbers. Port forwarding (DNAT — Destination NAT) forwards specific inbound port combinations to internal hosts. The router maintains a NAT table distinguishing: inbound TCP to :80 → forward to 192.168.100.80:80; inbound TCP to :443 → forward to 192.168.100.80:443; all other connections are outbound PAT sessions tracked by source port. Option A is incorrect because static NAT maps the entire IP (not just ports), and other internal hosts cannot use the same public IP for internet access when it's entirely mapped to the server. Option D's claim that a single IP cannot do both is false.",
    keywords: [
      "NAT",
      "PAT",
      "port forwarding",
      "DNAT",
      "static NAT",
      "NAT overload",
      "public IP",
      "inbound",
    ],
    estimated_time: 95,
  },

  {
    id: 39,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer discovers that a critical server running a proprietary application uses a non-standard TCP port 7443 for client communication. The perimeter firewall has a rule permitting TCP 7443 inbound to the server. Clients on the LAN connect successfully. However, remote clients connecting through a site-to-site VPN from a branch office report that they can reach the server on port 80 and port 443 but not on port 7443. The branch office VPN tunnel shows as UP and all standard traffic passes. The branch network team confirms no local firewall blocking port 7443 outbound. Which of the following is the MOST likely cause?",
    simplified_text:
      "VPN is up. Standard ports work through VPN but port 7443 is blocked. Local firewall at branch allows 7443 outbound. Where is the block?",
    options: [
      "A. The proprietary application on port 7443 uses UDP rather than TCP; the site-to-site VPN is configured to tunnel TCP traffic only, dropping UDP 7443 flows",
      "B. The site-to-site VPN's IPsec traffic selectors (proxy ACLs) on one or both firewalls do not include TCP port 7443 in the permitted traffic definitions; only traffic matching the traffic selectors is encrypted and tunneled through the VPN, while non-matching traffic is either dropped or sent unencrypted via the internet",
      "C. The server's host-based firewall is applying source-IP-based rules that permit TCP 7443 only from the local LAN subnet and deny it from the VPN tunnel's remote subnet",
      "D. TCP port 7443 is a well-known reserved port and ISPs performing deep packet inspection are blocking it on the VPN's underlying internet transit path",
    ],
    correct_answer: "B",
    explanation:
      "Site-to-site IPsec VPNs use traffic selectors (also called proxy ACLs or interesting traffic ACLs) to define which source/destination IP and port combinations are encrypted and sent through the tunnel. Traffic not matching the selectors is not tunneled. If the original VPN configuration only specified 'all IP traffic' (any port) but was later modified to specific ports, or if the default configuration only covered well-known ports, TCP 7443 may not be in the traffic selector. When branch clients send traffic to the server on port 7443, it doesn't match the IPsec tunnel selectors, is not encapsulated, and is either dropped by the VPN gateway or sent via the internet path where it fails. The fix is to update the traffic selectors on both VPN endpoint firewalls to include TCP port 7443 to the server's IP.",
    keywords: [
      "IPsec",
      "traffic selectors",
      "proxy ACL",
      "site-to-site VPN",
      "port 7443",
      "interesting traffic",
      "VPN tunnel",
    ],
    estimated_time: 100,
  },

  {
    id: 40,
    type: "MCQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A helpdesk technician is troubleshooting a workstation that cannot resolve external domain names despite having internet connectivity. Running nslookup google.com from the workstation returns 'DNS request timed out' using the default server. Running nslookup google.com 8.8.8.8 (specifying Google's DNS server explicitly) resolves successfully. The workstation's configured DNS server is 10.50.0.10 (the internal corporate DNS server). Pinging 10.50.0.10 succeeds. Which of the following represents the MOST likely explanation?",
    simplified_text:
      "nslookup times out using corporate DNS but works when Google DNS 8.8.8.8 is specified directly. Can ping the corporate DNS server. What is wrong?",
    options: [
      "A. The corporate DNS server at 10.50.0.10 is offline; the successful ping is responding from a different device with that IP due to an IP address conflict",
      "B. The corporate DNS server at 10.50.0.10 is reachable (ICMP responds) but the DNS service (UDP/TCP port 53) is not responding; the DNS service may be stopped, crashed, misconfigured to not forward external queries, or the DNS server's upstream forwarder is unreachable",
      "C. The workstation's host file has an incorrect entry for google.com that prevents the DNS query from being sent to the server; nslookup bypasses the hosts file only when an explicit server is specified",
      "D. The perimeter firewall is blocking DNS queries from the corporate DNS server to the internet; as a result the DNS server cannot recursively resolve external names and returns timeouts rather than answers",
    ],
    correct_answer: "B",
    explanation:
      "The evidence: ping to 10.50.0.10 succeeds (Layer 3 reachability is confirmed), but DNS queries to 10.50.0.10 time out. DNS operates on UDP port 53 (primarily) and TCP port 53 (for large responses). ICMP (ping) and UDP/TCP port 53 are independent protocols — a server can respond to ICMP while its DNS service is not functioning. The DNS service could be stopped, have crashed, be configured to only resolve internal zones (not forwarding external queries), or the server's forwarder configuration points to an upstream DNS that is unreachable. Note that Option D is also technically possible — if the corporate DNS server cannot reach its upstream forwarders, it would timeout on external queries. However, Option B encompasses Option D and is the broader correct answer covering all service-level explanations while the ping confirms the network path is fine.",
    keywords: [
      "nslookup",
      "DNS timeout",
      "UDP 53",
      "DNS service",
      "forwarder",
      "corporate DNS",
      "ping",
      "DNS resolution",
    ],
    estimated_time: 90,
  },

  /* ==========================================
   TROUBLESHOOTING  (MCQ 41–66)
   ========================================== */
  {
    id: 41,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is called to a law firm where a paralegal reports that their Windows 11 workstation boots to a desktop but within 60-90 seconds the screen goes black, the mouse cursor disappears, and the system becomes completely unresponsive. The workstation must be hard-rebooted. On every reboot the same pattern occurs. Safe Mode boots successfully and the system remains stable indefinitely. The technician reviews the System event log before the next crash but finds no critical events logged before the crash. Task Manager shows Explorer.exe CPU usage spiking to 100% for 15-20 seconds immediately before each crash. Which of the following is the MOST precise diagnosis?",
    simplified_text:
      "Windows 11 crashes 60-90 seconds after boot every time. Works fine in Safe Mode. Explorer.exe spikes to 100% CPU just before crash. No event logs. What is the diagnosis?",
    options: [
      "A. The workstation's HDD is failing; the 60-90 second delay before crash corresponds to the time Windows takes to attempt to load files from bad sectors, and the subsequent crash is a storage I/O failure",
      "B. A startup program, shell extension, or Windows service that loads in normal mode but not Safe Mode is causing Explorer.exe to crash; the Explorer.exe CPU spike indicates it is attempting to load or enumerate a problematic component (corrupted shell extension, faulty third-party context menu handler, or broken startup application) before the crash",
      "C. The graphics driver is incompatible with Windows 11 and crashes after a 60-90 second initialization period; the black screen and missing cursor indicate a GPU driver kernel fault",
      "D. The user profile is corrupted; Windows 11 loads the default temporary profile in 60-90 seconds when the primary profile fails to load, causing Explorer.exe to restart repeatedly until the system becomes unresponsive",
    ],
    correct_answer: "B",
    explanation:
      "Safe Mode is the key diagnostic: it loads only essential Microsoft drivers and services, disabling third-party services and startup programs. The system works indefinitely in Safe Mode, proving hardware is fine and core Windows components are functional. The 60-90 second window corresponds to Windows completing normal startup — loading all startup apps, shell extensions, and services. Explorer.exe spiking to 100% CPU immediately before the crash indicates Explorer.exe is trying to load something that causes it to loop or crash. Shell extensions (context menu handlers, icon overlays, property handlers) load into Explorer.exe's process space. A corrupted or incompatible shell extension from a third-party application can cause exactly this pattern. Diagnosis: use Autoruns (Sysinternals) in Safe Mode to identify and disable third-party shell extensions and startup entries, then reboot to identify the culprit.",
    keywords: [
      "Safe Mode",
      "Explorer.exe",
      "shell extension",
      "startup program",
      "Windows 11",
      "crash",
      "Autoruns",
      "startup",
    ],
    estimated_time: 100,
  },

  {
    id: 42,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a database server that is experiencing performance degradation during business hours. The server's performance monitoring shows: CPU utilization 18-22%, RAM utilization 71% (stable), disk I/O read: 98% utilization sustained, disk I/O write: 12% utilization, network: 340Mbps of 1Gbps used. The OS drive is a SATA SSD. The database data files are stored on a 4-drive RAID 5 array of 7200RPM HDDs. The database administrator confirms a significant increase in concurrent user queries over the past month since a new reporting module was deployed. Which of the following MOST precisely identifies the bottleneck and correct resolution?",
    simplified_text:
      "Database server shows 98% disk read utilization on a RAID 5 HDD array during business hours. CPU and RAM are fine. New reporting module was recently added. What is the bottleneck?",
    options: [
      "A. The network link at 340Mbps of 1Gbps is approaching saturation; upgrading to 10Gbps networking will resolve the performance degradation by allowing database query results to be delivered to clients faster",
      "B. The RAID 5 HDD array is the bottleneck; 7200RPM HDDs in RAID 5 have limited random read IOPS (approximately 400-600 IOPS total for 4 drives), and the new reporting module generates high volumes of random read queries that exceed the array's IOPS capacity; migrating the database data files to an NVMe SSD or SSD-based RAID array will resolve the I/O bottleneck",
      "C. The RAM at 71% utilization is insufficient; the database's buffer pool cannot cache enough data pages in memory, causing excessive physical disk reads; expanding RAM to 256GB will eliminate the disk read bottleneck by allowing the entire working dataset to be cached",
      "D. The CPU at 18-22% is the bottleneck because database query execution plans are suboptimal; the CPU bottleneck causes query queuing which manifests as high disk I/O wait time",
    ],
    correct_answer: "B",
    explanation:
      "The clear bottleneck indicator is 98% sustained disk I/O on the read path with the new reporting module as the causal change. RAID 5 with 7200RPM HDDs has fundamental IOPS limitations: each HDD provides approximately 100-150 random read IOPS, so 4 drives × 130 IOPS = approximately 520 random IOPS total. Modern database reporting queries perform many small random reads. The new module clearly pushes random read IOPS beyond the array's capacity. CPU at 18-22% (not bottlenecked), RAM at 71% (with remaining 29% headroom — more RAM would help but the disk is saturated first), and network at 34% (plenty of headroom) all confirm disk I/O is the sole bottleneck. NVMe SSDs provide 500,000+ random read IOPS — resolving this definitively.",
    keywords: [
      "RAID 5",
      "HDD",
      "IOPS",
      "disk I/O",
      "random read",
      "NVMe",
      "database",
      "bottleneck",
      "reporting",
    ],
    estimated_time: 100,
  },

  {
    id: 43,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A Windows 10 workstation belonging to a marketing executive experiences a specific failure: Microsoft Outlook launches, displays the splash screen, shows 'Loading Profile' for approximately 2 minutes, and then crashes with no error message. Other Office applications (Word, Excel) open normally. A second Outlook profile created for testing opens within 5 seconds. The executive's Outlook profile connects to an Exchange server via the corporate LAN. The Exchange mailbox size is 48GB. The Outlook OST (offline cache) file is 46GB. Running Outlook with the /safe switch (disabling add-ins) still results in the same 2-minute hang and crash. Which of the following is the MOST likely cause and correct remediation?",
    simplified_text:
      "Outlook hangs for 2 minutes then crashes when loading main profile. New test profile opens fast. Safe mode (no add-ins) still crashes. OST file is 46GB. What is wrong?",
    options: [
      "A. The Outlook add-ins are corrupted; the /safe switch disables them but the corrupted add-in registry entries still cause a crash during profile initialization before add-in loading begins",
      "B. The 46GB OST file is corrupted or has grown beyond the practical operational threshold; at 46GB the OST file's internal B-tree index has degraded performance, and a file system-level corruption may be causing the crash; rebuilding the OST file (deleting the OST and allowing Outlook to recreate it from Exchange) will resolve the issue",
      "C. The Exchange server's mailbox database hosting the 48GB mailbox has a corrupted item that Outlook is attempting to synchronize; running New-MailboxRepairRequest on the Exchange server will repair the database corruption",
      "D. The workstation's disk has insufficient free space to load the 46GB OST file into memory during Outlook initialization; the OS is failing to memory-map the OST file causing the crash",
    ],
    correct_answer: "B",
    explanation:
      "The /safe switch test eliminating add-ins is key: the crash persists in safe mode, definitively ruling out add-in corruption. The new profile opens in 5 seconds, confirming Outlook itself is functional and Exchange connectivity is fine. The primary difference between the profiles is the 46GB OST file. Large OST files (especially approaching or exceeding 50GB) frequently develop internal index fragmentation and corruption that is not detectable without opening the file — Outlook attempts to verify and initialize the OST on launch, and during this process with a corrupted or severely fragmented 46GB file, the operation times out or crashes. The fix is to close Outlook, rename/delete the OST file, and reopen Outlook — which triggers a fresh OST download from Exchange. The 2-minute hang is the initialization timeout. Option C (Exchange-side repair) would not explain why a fresh profile works instantly.",
    keywords: [
      "Outlook",
      "OST file",
      "Exchange",
      "profile",
      "corruption",
      "46GB",
      "OST rebuild",
      "/safe switch",
    ],
    estimated_time: 100,
  },

  {
    id: 44,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is investigating a production Windows Server 2022 that is consuming 100% of available disk I/O on the system drive for extended periods, causing server responsiveness to degrade severely. Performance Monitor confirms the bottleneck is sustained high write activity. The server runs IIS web hosting, SQL Server Express, and several scheduled tasks. Task Manager shows that the 'System' process and 'svchost.exe (LocalService)' are the top disk writers. The event log shows no errors. The server's C: drive is a 256GB SSD with 12GB free space. The server has 64GB RAM and only 8GB is in active use. Which of the following is the MOST likely explanation?",
    simplified_text:
      "Server has 100% disk I/O sustained writes on C: drive. Only 12GB free on 256GB SSD. 64GB RAM but only 8GB used. What is the most likely cause?",
    options: [
      "A. SQL Server Express is logging transaction logs to the system drive; the transaction log has grown to fill the available space and SQL Server is performing excessive log flushes as it approaches the size limit",
      "B. Windows is aggressively writing to the page file on the C: drive due to a Windows memory management bug; despite only 8GB of 64GB RAM being actively used, Windows is pre-paging memory to disk as a speculative performance optimization",
      "C. The SSD has only 12GB free space — approximately 4.7% of total capacity; SSDs require approximately 10-15% free space for efficient wear leveling and garbage collection; at 4.7% free space, the SSD controller's write amplification factor has increased dramatically, and background garbage collection is consuming essentially all write I/O bandwidth, making the drive appear to have 100% I/O utilization even from small write operations",
      "D. Windows Volume Shadow Copy Service is creating frequent shadow copies of the system drive due to SQL Server's VSS writer component; each shadow copy operation causes 100% disk I/O for its duration",
    ],
    correct_answer: "C",
    explanation:
      "This is a critical and frequently overlooked SSD behavior. NAND flash cannot overwrite data in place — it must erase before writing, and erasure happens in blocks (typically 256KB-4MB). SSDs manage this via a garbage collection process that runs in the background. When free space drops below approximately 10-15% of total capacity, the SSD cannot pre-erase blocks in idle time, forcing write amplification where every write requires a read-modify-erase-write cycle. With only 12GB free (4.7%), the controller is performing intensive garbage collection concurrent with writes, consuming virtually all write bandwidth and causing the observed 100% I/O. With 64GB RAM and only 8GB used, paging is not the issue. Freeing SSD space (to at least 10-15%) by removing temporary files, moving data, or migrating to a larger drive will immediately resolve the I/O saturation.",
    keywords: [
      "SSD",
      "free space",
      "garbage collection",
      "write amplification",
      "NAND",
      "SSD performance",
      "wear leveling",
      "I/O",
    ],
    estimated_time: 105,
  },

  {
    id: 45,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a workstation where a user reports that their second monitor stopped working after a Windows Update was applied overnight. The primary monitor connected via DisplayPort functions normally. The secondary monitor connected via HDMI 2.0 shows no signal. The user has not changed any physical connections. Device Manager shows a single GPU with the display adapter and one monitor listed. In Display Settings only one display is shown. The GPU has one DisplayPort and one HDMI port. The technician confirms the HDMI cable and monitor are functional by testing on another machine. Which sequence of troubleshooting steps is MOST appropriate?",
    simplified_text:
      "Second monitor via HDMI stopped working after Windows Update. First monitor via DisplayPort is fine. Device Manager shows only one monitor. What is the best troubleshooting sequence?",
    options: [
      "A. Immediately perform a full Windows reinstallation; driver-level changes from Windows Update that affect GPU enumeration of monitors require a clean OS installation to correct",
      "B. Roll back the GPU driver to the previous version using Device Manager (Display Adapters → right-click GPU → Properties → Driver → Roll Back Driver); if rollback resolves the issue, the Windows Update included a GPU driver update that broke HDMI output; if rollback is unavailable, uninstall the current driver using DDU in safe mode and install the previous stable driver version manually",
      "C. Replace the HDMI cable with a DisplayPort cable and use a DisplayPort to HDMI adapter; the Windows Update modified the HDMI protocol handler and only native DisplayPort output is reliable post-update",
      "D. Reseat the GPU in the PCIe slot; Windows Update processes can cause PCIe enumeration failures that present as lost display outputs",
    ],
    correct_answer: "B",
    explanation:
      "The timing correlation (Windows Update overnight → HDMI stops working) combined with Device Manager showing only one monitor (OS-level, not hardware connection issue) is a strong indicator of a GPU driver update causing regression. Windows Update frequently includes GPU driver updates. A specific driver version may have a bug affecting HDMI output enumeration while DisplayPort functions correctly. Rolling back the driver via Device Manager is the correct first step — it's reversible, targeted, and directly addresses the root cause hypothesis. If rollback is grayed out (update was the first driver install), using DDU (Display Driver Uninstaller) in Safe Mode to completely remove the driver and installing the previous certified driver is the next step. OS reinstall (Option A) is completely disproportionate. Reseating the GPU (Option D) would not change after a software update.",
    keywords: [
      "GPU driver",
      "Windows Update",
      "HDMI",
      "Display Settings",
      "Device Manager",
      "driver rollback",
      "DDU",
      "display driver",
    ],
    estimated_time: 90,
  },

  {
    id: 46,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is investigating a Windows 10 workstation where the C: drive, a 1TB NVMe SSD, shows 98% full in File Explorer despite a user profile that should only contain approximately 15GB of data. Running WinDirStat reveals that a folder at C:\\Windows\\SoftwareDistribution\\Download contains 847GB of files. The files have names consisting of random hexadecimal characters. The Windows Update service is confirmed running. The system successfully applies Windows Updates. Which of the following MOST accurately explains this condition and the correct remediation?",
    simplified_text:
      "C: drive is almost full. WinDirStat shows 847GB in Windows\\SoftwareDistribution\\Download. Windows Update still works. What is the situation and fix?",
    options: [
      "A. The workstation has been compromised; the randomly-named files in SoftwareDistribution are malware payloads being staged for deployment to other network machines; the Windows Update service was hijacked to disguise the malicious download activity",
      "B. Windows Update downloads update packages to SoftwareDistribution\\Download before installing them; after successful installation, cleanup of this folder is normally automatic but can fail if the Windows Update cleanup task is corrupted or if accumulated failed/partial downloads were never deleted; the 847GB accumulation indicates the cleanup process has failed over an extended period; stopping Windows Update service and deleting the contents of SoftwareDistribution\\Download, then restarting the service resolves this",
      "C. The SoftwareDistribution folder has been deliberately populated by the Windows Delivery Optimization service which downloaded updates on behalf of other network machines; this is a BITS (Background Intelligent Transfer Service) peer caching feature that can be disabled in Settings",
      "D. The 847GB represents the uninstall files for all Windows Updates applied since the OS was installed; these are required to uninstall updates and cannot be safely deleted without using the built-in Disk Cleanup tool's 'Clean up system files' option",
    ],
    correct_answer: "B",
    explanation:
      "The SoftwareDistribution\\Download folder is the legitimate Windows Update staging area where update packages are downloaded before installation. After successful installation, Windows should clean this folder automatically via the Update Cleanup task. When this cleanup fails — due to corrupted task scheduler entries, failed downloads that were never retried, or accumulated partial downloads — the folder grows unbounded. 847GB over time is unusual but can accumulate on systems that have been active for years, particularly if update packages were downloaded but not successfully cleaned. The random hexadecimal names are legitimate Windows Update package naming conventions. The remediation is: Stop-Service wuauserv → delete C:\\Windows\\SoftwareDistribution\\Download\\* → Start-Service wuauserv. Windows will recreate necessary files. Disk Cleanup's 'Windows Update Cleanup' option also handles this.",
    keywords: [
      "SoftwareDistribution",
      "Windows Update",
      "Download folder",
      "disk space",
      "cleanup",
      "wuauserv",
      "Disk Cleanup",
    ],
    estimated_time: 90,
  },

  {
    id: 47,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A workstation technician is troubleshooting a machine where the user reports that all text in Windows applications has been displaying at an incorrect size since the user 'changed a display setting.' All text in File Explorer, Notepad, Microsoft Office, and the taskbar is approximately 150% larger than normal. The screen resolution is confirmed at the correct native 1920×1080 for the connected 24-inch monitor. The Display Settings show Scale set to 150%. The user wants all text returned to normal size without changing the screen resolution. Which setting should be adjusted?",
    simplified_text:
      "All Windows text is 150% too large. Resolution is correct at 1920x1080. Display Scale shows 150%. User wants text normal size. What to change?",
    options: [
      "A. Reduce the screen resolution from 1920×1080 to 1280×720 to make the text appear smaller; this changes the logical pixel density and reduces text size",
      "B. In Display Settings, change the Scale setting from 150% to 100%; Windows Display Scaling (DPI scaling) enlarges all UI elements and text proportionally while maintaining the native resolution — setting it to 100% restores the original text and UI size",
      "C. Right-click each application's executable and select Properties → Compatibility → 'Override high DPI scaling behavior' to restore each application's text to normal size individually",
      "D. In Control Panel → Appearance and Personalization → Display, change the font size from 'Large' to 'Normal'; the font size setting is separate from screen resolution and scale",
    ],
    correct_answer: "B",
    explanation:
      "Windows Display Scaling (DPI scaling) is the system-wide setting that proportionally enlarges all UI elements, text, and icons while preserving the native screen resolution. When set to 150%, all elements are 1.5× their 100% size. Setting Scale to 100% in Settings → System → Display restores all elements to their native pixel-accurate size. This is the correct and clean solution. Reducing resolution (Option A) would make the screen physically blurrier while making elements appear smaller — not appropriate for a native 1080p monitor. Option C is an application-level workaround used for legacy apps that don't support DPI awareness, not the system-wide fix. Option D's 'font size' setting in the old Control Panel location was deprecated and its behavior is now handled by the Scale setting.",
    keywords: [
      "DPI scaling",
      "Windows display scale",
      "150%",
      "text size",
      "Display Settings",
      "High DPI",
      "resolution",
    ],
    estimated_time: 70,
  },

  {
    id: 48,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician receives a critical ticket: a Windows Server 2019 virtual machine has been migrated to a new VMware ESXi host and will not boot. The boot error message reads: '0xc0000225 — A required device isn't connected or can't be accessed.' The VM's virtual disk (VMDK) is confirmed attached and the datastore shows no errors. The original VM used a physical host with an LSI Logic SAS controller. The new ESXi host's VM configuration uses VMware Paravirtual SCSI (PVSCSI) as the controller type. The technician attaches a Windows Server 2019 ISO to the VM and boots into recovery mode. Which of the following is the MOST precise cause and resolution?",
    simplified_text:
      "Migrated Windows Server VM won't boot. Error 0xc0000225. Storage controller changed from LSI Logic to PVSCSI. What is wrong and how to fix it?",
    options: [
      "A. The VMDK file was corrupted during migration; use VMware's vmkfstools to repair the virtual disk before attempting to boot",
      "B. Error 0xc0000225 in this context indicates that Windows cannot find its boot disk because the guest OS does not have the PVSCSI driver loaded in the boot driver set; when the storage controller type was changed from LSI Logic SAS to PVSCSI, Windows can no longer enumerate the boot disk at startup because PVSCSI requires a driver that was not present in the original LSI Logic SAS configuration; from recovery mode, inject the PVSCSI driver into the offline registry using DISM or manually add the vmw_pvscsi.sys driver to the critical boot driver list",
      "C. The BCD (Boot Configuration Data) store on the VM's boot partition does not contain the correct disk identifier for the VMDK; use bcdboot to rebuild the BCD from the recovery environment",
      "D. The migration changed the VM's machine GUID and Windows Server 2019's volume activation has invalidated the OS installation, preventing boot until reactivation is completed",
    ],
    correct_answer: "B",
    explanation:
      "This is a precise and important virtualization troubleshooting scenario. 0xc0000225 means 'The Boot Selection Failed Because a Required Device is Inaccessible' — Windows cannot see its boot disk. The disk is attached and the datastore is healthy, so the physical/virtual disk layer is fine. The root cause is the storage controller change: the original VM used LSI Logic SAS, for which Windows has an inbox driver loaded at boot. PVSCSI (VMware's high-performance paravirtual controller) requires a specific VMware driver (vmw_pvscsi.sys) that must be injected into the Windows boot image. Since the original installation never needed or loaded the PVSCSI driver (LSI Logic was used), Windows cannot enumerate any storage controller at boot time. From the recovery environment, use DISM to inject the PVSCSI driver into the offline Windows image or manually add it to the registry hive's critical driver list.",
    keywords: [
      "0xc0000225",
      "PVSCSI",
      "LSI Logic",
      "storage controller",
      "driver injection",
      "DISM",
      "VMware",
      "boot driver",
    ],
    estimated_time: 105,
  },

  {
    id: 49,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is supporting a remote user whose laptop webcam stopped working after the laptop was repaired at a third-party shop for a screen replacement. The user is on Windows 11. The webcam does not appear in Device Manager under 'Imaging Devices' or anywhere else. The laptop model has an integrated webcam that is not externally replaceable without specialized tools. The technician remotely accesses the laptop. A USB tree view tool shows the USB bus correctly enumerates the keyboard, touchpad, and fingerprint reader but the webcam hub device is absent from the USB bus entirely. Which of the following is the MOST likely cause?",
    simplified_text:
      "Webcam is completely absent from the USB bus after a screen replacement by a third-party shop. Other USB devices on the same hub work fine. What is the most likely cause?",
    options: [
      "A. A Windows 11 privacy update has automatically disabled the webcam in the operating system; navigate to Settings → Privacy → Camera and toggle the camera permission to 'On'",
      "B. The webcam's internal USB cable was not reconnected or was damaged during the screen replacement procedure; integrated webcams connect via a thin USB cable that routes through the display hinge — disconnection or damage would cause complete absence from the USB bus",
      "C. The third-party screen replacement used a panel that does not include an integrated webcam module; the original screen's webcam was not transferred to the replacement panel",
      "D. The webcam driver was uninstalled during the Windows Update that occurred while the laptop was at the repair shop; reinstalling the webcam driver from the manufacturer's website will restore detection",
    ],
    correct_answer: "B",
    explanation:
      "The USB bus enumeration is the critical diagnostic — the webcam is completely absent from the USB topology tree. A software issue (privacy settings, driver, Windows Update) would show the device in the USB bus as a present hardware device that either lacks a driver or is administratively disabled. Complete absence from the USB bus means the hardware itself is not electrically connected to the USB hub. Integrated laptop webcams use a thin, flat USB cable that routes through the laptop body and hinge assembly to the motherboard's USB hub. During screen replacement, this cable must be disconnected and reconnected. A third-party technician who failed to reconnect it, connected it incompletely, or damaged it during the repair would produce exactly this symptom: all other screen-integrated devices (if connected via different cables) work fine, but the webcam, with its own discrete USB cable, is absent. Physical inspection of the webcam cable connector on the motherboard is required.",
    keywords: [
      "webcam",
      "USB bus",
      "screen replacement",
      "USB cable",
      "Device Manager",
      "integrated webcam",
      "hardware absent",
    ],
    estimated_time: 95,
  },

  {
    id: 50,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a ticket where a user's Windows 11 PC produces a 'Your PC did not start correctly' screen after an ungraceful shutdown caused by a power failure. The user chose 'Restart' from the recovery screen but the PC loops back to the same error screen on every boot. Advanced options are accessible. The technician opens the Command Prompt from Advanced Options and runs 'sfc /scannow' — it returns 'Windows Resource Protection found corrupt files but was unable to fix some of them.' Running 'DISM /Online /Cleanup-Image /RestoreHealth' returns error 87 (invalid parameter) with the message 'The source files could not be found.' Which of the following represents the correct next step?",
    simplified_text:
      "Windows won't boot after power failure. SFC finds corrupt files it can't fix. DISM fails with error 87 and can't find source files. What is the next step?",
    options: [
      "A. Run 'chkdsk C: /f /r' from the recovery command prompt to repair the file system before retrying SFC and DISM; file system errors prevent both tools from functioning correctly",
      "B. The DISM command fails because it requires internet access to download repair files from Windows Update when the source is not specified; the recovery environment may not have network access; provide the source explicitly: DISM /Image:C:\\ /Cleanup-Image /RestoreHealth /Source:wim:D:\\sources\\install.wim:1 /LimitAccess using a mounted Windows 11 ISO as the repair source",
      "C. The SFC and DISM failures confirm the Windows installation is beyond repair; proceed immediately with formatting the drive and performing a clean Windows 11 installation",
      "D. Boot into Safe Mode and run SFC /scannow again; SFC can repair files in Safe Mode that it cannot repair in the recovery environment because Safe Mode loads the actual Windows environment rather than the recovery WinPE environment",
    ],
    correct_answer: "B",
    explanation:
      "DISM with /RestoreHealth by default downloads component files from Windows Update. Error 87 with 'source files could not be found' in the recovery environment indicates the DISM instance cannot access Windows Update (no network in recovery, or network not configured). The solution is to provide a local source: mount a Windows 11 ISO (or use a Windows 11 installation USB) and point DISM to the install.wim file with the /Source parameter and /LimitAccess to prevent fallback to Windows Update. The /Image:C:\\ parameter tells DISM to repair the offline Windows installation at C:\\ rather than the currently running recovery environment. Option A (chkdsk) is a valid additional step but doesn't explain the DISM error and shouldn't be 'next' before addressing the DISM source issue. Option C is premature — repair options haven't been exhausted.",
    keywords: [
      "DISM",
      "SFC",
      "RestoreHealth",
      "error 87",
      "source files",
      "install.wim",
      "recovery environment",
      "Windows repair",
    ],
    estimated_time: 95,
  },

  {
    id: 51,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a workstation where the user reports that print jobs sent to a network printer are disappearing without printing. The print job appears in the print queue briefly, then disappears without the document being printed. No error messages are displayed. Other users on the network can print to the same printer without issue. The printer is online and has paper. The technician clears the print queue, restarts the Print Spooler service on the workstation, and attempts another test print — same result. The print job disappears again. A permissions check shows the user has 'Print' permission on the shared printer. Which of the following should the technician investigate NEXT?",
    simplified_text:
      "User's print jobs disappear silently from the queue without printing. Other users print fine. Spooler restarted. Permissions are correct. What to check next?",
    options: [
      "A. Replace the printer's USB cable with a new one; silent print job deletion is caused by USB communication errors between the print server and the printer",
      "B. Check the printer driver installed on the user's workstation — the user may have an incorrect, corrupted, or mismatched printer driver version compared to what the print server is providing; a driver mismatch causes the spooler to silently discard jobs that fail the driver rendering stage before transmission",
      "C. Increase the printer's paper tray capacity; print jobs are silently cancelled when the printer's paper capacity is insufficient for the job size",
      "D. Check if the user's workstation has a duplicate printer entry in their Printers & Scanners settings pointing to a different, offline printer with the same display name, causing jobs to be routed to the offline device",
    ],
    correct_answer: "B",
    explanation:
      "Silent print job deletion — the job appears briefly and disappears without error and without printing — is the classic symptom of a printer driver rendering failure on the client. The print spooler receives the job, passes it to the printer driver for rendering (converting the document to the printer's page description language), and if the driver encounters an error during rendering, it silently discards the job and clears it from the queue. Other users printing successfully means the printer and print server are fine — the fault is client-specific. The most common cause is an incorrect, corrupt, or outdated printer driver on that specific workstation. Removing and reinstalling the correct driver from the print server (connecting to \\printserver\printername to trigger automatic driver download) or manually installing the correct driver typically resolves this.",
    keywords: [
      "print spooler",
      "printer driver",
      "silent failure",
      "print queue",
      "driver mismatch",
      "Print Spooler",
      "rendering",
    ],
    estimated_time: 90,
  },

  {
    id: 52,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is investigating a workstation where Windows Hello Face authentication stopped working. The system displays 'Windows Hello is currently unavailable' when the user attempts face login. The user's PIN still works. Device Manager shows the Windows Hello compatible IR camera under 'Cameras' with no warning icons and the driver reports as functioning correctly. The Windows Hello setup wizard cannot detect the camera when the user attempts to reconfigure face recognition. The camera works correctly in third-party video conferencing applications using the regular webcam feed. The IR camera and regular webcam appear as two separate devices in Device Manager. Which of the following MOST accurately identifies the fault?",
    simplified_text:
      "Windows Hello face recognition stopped working. IR camera shows in Device Manager with no errors. Regular webcam works in video apps. PIN still works. What is wrong?",
    options: [
      "A. The IR camera's lens has been physically covered or obscured; Windows Hello requires an unobstructed field of view and will report unavailability if the lens is blocked",
      "B. A Windows Update has disabled the Windows Hello biometric service; re-enabling the Windows Biometric Service (WbioSrvc) in Services.msc will restore Hello functionality",
      "C. The Windows Hello infrastructure component that interfaces between the biometric service and the IR camera has become decoupled — this is commonly caused by a Windows Update that reverted the Windows Hello configuration, a Group Policy change, or corruption of the NGC (Next Generation Credentials) folder; the IR camera functions for general use because regular capture works, but the Hello-specific IR depth/pattern capture pipeline is broken; clearing the NGC folder and re-enrolling the face resolves this",
      "D. The IR camera requires Windows Hello to be configured from the BIOS/UEFI firmware settings; recent UEFI updates reset this setting and it must be re-enabled before Windows can use the IR camera for authentication",
    ],
    correct_answer: "C",
    explanation:
      "The IR camera functioning in Device Manager with no errors and working in video applications confirms the hardware and driver are intact. Windows Hello face authentication uses a specific secure pipeline: the Windows Biometric Service coordinates with the Hello NGC (Next Generation Credentials) infrastructure to capture IR frames and compare against enrolled biometric templates stored in the NGC folder. When the NGC folder or Windows Hello enrollment data becomes corrupted (common after major Windows Updates or profile migrations), Windows Hello reports 'currently unavailable' even though the hardware is functional — because the software coordination layer between the camera and the biometric matching engine is broken. Clearing the NGC folder (C:\\Windows\\ServiceProfiles\\LocalService\\AppData\\Local\\Microsoft\\Ngc) and re-enrolling face recognition rebuilds the Hello infrastructure cleanly.",
    keywords: [
      "Windows Hello",
      "IR camera",
      "NGC folder",
      "biometric service",
      "face recognition",
      "WbioSrvc",
      "enrollment",
    ],
    estimated_time: 95,
  },

  {
    id: 53,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is supporting a user whose new laptop consistently disconnects from the corporate Wi-Fi after exactly 20 minutes of idle activity. The disconnection occurs even when the laptop's lid is open. Closing and reopening the lid does not reproduce the issue — only idle time triggers it. Setting the Windows power plan to 'High Performance' does not resolve the issue. The corporate Wi-Fi uses 802.11ax with WPA2-Enterprise. Other laptops of the same model do not have this issue. Checking Device Manager → Network Adapters → Wi-Fi adapter → Properties → Power Management shows 'Allow the computer to turn off this device to save power' is already unchecked. Which of the following should the technician investigate NEXT?",
    simplified_text:
      "Laptop disconnects from Wi-Fi after exactly 20 minutes idle. Power Management on adapter is already unchecked. High Performance plan doesn't help. Other same-model laptops are fine. What to check next?",
    options: [
      "A. Update the Wi-Fi adapter driver to the latest version; the current driver has a 20-minute idle timeout hardcoded that was corrected in a later release",
      "B. Configure the corporate WPA2-Enterprise RADIUS server's session timeout to 25 minutes instead of 20 minutes; the server is terminating the authentication session and the client disconnects when its authentication token expires",
      "C. Disable the Windows 802.11 roaming aggressiveness setting; high roaming sensitivity causes the adapter to disconnect at 20-minute intervals while scanning for better APs",
      "D. Check the Wi-Fi adapter's advanced driver properties for a 'Selective Suspend' or 'U-APSD (Unscheduled Automatic Power Save Delivery)' or similar idle power-saving parameter; despite the Windows-level power management checkbox being unchecked, the adapter's driver-level power saving features may have a separate 20-minute inactivity timeout that is not exposed through the standard Power Management tab",
    ],
    correct_answer: "D",
    explanation:
      "The Windows Power Management 'Allow the computer to turn off this device' checkbox controls Windows' ability to request device power state changes through the OS power manager. However, modern Wi-Fi adapter drivers have additional proprietary power management settings accessible through the adapter's Advanced Properties tab in Device Manager — settings like 'Idle Timeout', 'Selective Suspend Timeout', 'Wake on Magic Packet', 'U-APSD', and various OEM-specific power control parameters. These operate at the driver level, independent of the Windows Power Management checkbox. The exact 20-minute pattern on a single specific laptop (others not affected, suggesting individual driver configuration state) points to a driver-level idle timer. Checking and disabling all power-related settings in the adapter's Advanced Properties tab is the correct next step.",
    keywords: [
      "Wi-Fi",
      "idle disconnect",
      "driver power management",
      "Selective Suspend",
      "U-APSD",
      "Advanced Properties",
      "20 minutes",
      "adapter",
    ],
    estimated_time: 100,
  },

  {
    id: 54,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a workstation that is experiencing random, infrequent BSOD crashes (approximately once per week) with different stop codes each time — including 0x0000001E (KMODE_EXCEPTION_NOT_HANDLED), 0x00000050 (PAGE_FAULT_IN_NONPAGED_AREA), and 0x0000007F (UNEXPECTED_KERNEL_MODE_TRAP). The system has 32GB DDR4 ECC RAM. The ECC error log shows zero corrected or uncorrected errors over 4 weeks. MemTest86 (12 passes) reports no errors. CPU stress testing for 8 hours produces no errors. The system has been running for 18 months. All drivers are current. Which component should the technician suspect and what diagnostic approach confirms it?",
    simplified_text:
      "Weekly BSODs with different stop codes. ECC RAM shows zero errors. MemTest passes. CPU stress test passes. 18 months old. What to suspect and how to diagnose?",
    options: [
      "A. The ECC RAM, despite showing zero errors in the log, has a failing DRAM cell that only triggers errors under specific memory access patterns not covered by MemTest86; replace all RAM and observe for 4 weeks",
      "B. The NVMe SSD is developing bad sectors; different BSOD codes are generated depending on which OS component attempts to access a bad sector; run a full surface scan using the SSD manufacturer's diagnostic tool",
      "C. The motherboard's PCH (Platform Controller Hub) or a peripheral controller chip has an intermittent hardware fault; varied stop codes, ECC-clean RAM, passing CPU and memory stress tests, and 18-month age point to degrading silicon on the motherboard that manifests under specific system conditions; use Windows Reliability Monitor, enable kernel memory dump analysis with WinDbg, and examine crash dump fault module names to identify the specific failing component path",
      "D. A recently installed application is causing kernel instability through a device driver conflict; review Event Viewer application log entries from 24 hours before each BSOD for application crashes that may correlate with the subsequent BSOD",
    ],
    correct_answer: "C",
    explanation:
      "The diagnostic pattern — varied stop codes, ECC zero errors, passing MemTest (which tests DRAM chips, not the memory controller or interconnects), passing CPU stress, current drivers, 18-month operational age — creates a profile that points away from RAM, CPU, and software, toward motherboard hardware degradation. The motherboard's PCH handles many I/O functions (USB, SATA, NVMe through chipset lanes, audio, etc.), and an intermittent fault in PCH silicon, a power regulation component, or a PCB trace can produce varied BSODs depending on which subsystem is accessed at the time of failure. WinDbg analysis of kernel memory dumps reveals the specific fault address and module, often identifying the subsystem (e.g., ntoskrnl!KeAcquireSpinLockRaiseToDpc in a specific device's interrupt handler) confirming the failing hardware path. ECC tests DRAM; it does not test the memory controller on the CPU or the PCH.",
    keywords: [
      "BSOD",
      "PCH",
      "motherboard",
      "varied stop codes",
      "WinDbg",
      "kernel dump",
      "ECC",
      "memory controller",
    ],
    estimated_time: 105,
  },

  {
    id: 55,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is investigating a workstation running Windows 10 where the user's local Administrator account has been disabled and the user does not know the password to any other administrator account on the machine. The machine is not domain-joined. The technician needs to regain administrative access without reinstalling Windows and without data loss. Which of the following methods is technically correct and appropriate?",
    simplified_text:
      "Local admin account disabled on a non-domain Windows 10 PC. No other admin account password is known. How to regain admin access without reinstalling?",
    options: [
      "A. Boot from a Windows 10 installation USB in repair mode, access the command prompt, replace the Utilman.exe binary with cmd.exe on the system drive, reboot normally, and use the accessibility button on the login screen to launch an elevated command prompt to re-enable the Administrator account via 'net user administrator /active:yes'",
      "B. Press F8 during boot to access legacy boot options and select 'Repair Your Computer' to access a built-in account recovery wizard that resets all local account passwords without requiring existing credentials",
      "C. Boot from a Windows 10 installation USB and choose 'Reset this PC' keeping personal files; the reset process re-enables the built-in Administrator account as part of the reset procedure",
      "D. Contact Microsoft support with the product key and they will provide a recovery PIN that unlocks disabled local Administrator accounts remotely",
    ],
    correct_answer: "A",
    explanation:
      "Option A describes the Utilman.exe (Utility Manager) replacement technique — a well-known Windows password recovery method. Utilman.exe runs as SYSTEM at the login screen when the accessibility button is clicked. Replacing it with cmd.exe (from a recovery environment where the disk is accessible) causes a SYSTEM-level command prompt to open at the login screen when the accessibility button is pressed — before any account login is required. This SYSTEM-level cmd.exe has sufficient privileges to run 'net user administrator /active:yes' to re-enable the built-in Administrator account. Note: This method should only be used by authorized technicians on hardware they have physical access to and legitimate authorization for, and the Utilman.exe should be restored afterward. Option B is incorrect — F8 legacy boot in Windows 10 does not include a password reset wizard. Option C resets the OS. Option D does not exist.",
    keywords: [
      "Utilman.exe",
      "local administrator",
      "password recovery",
      "net user",
      "Windows 10",
      "SYSTEM",
      "login screen",
      "recovery",
    ],
    estimated_time: 95,
  },

  {
    id: 56,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a report that a Windows 11 workstation is unable to connect to a specific internal web application at https://intranet.corp.local. Other websites and applications are accessible. The browser (Chrome) displays 'ERR_CONNECTION_REFUSED'. Running 'curl https://intranet.corp.local -v' confirms 'Connection refused.' Nslookup resolves intranet.corp.local to 10.50.0.88 correctly. A ping to 10.50.0.88 succeeds. Test-NetConnection -ComputerName 10.50.0.88 -Port 443 returns 'TcpTestSucceeded: False.' Another workstation can connect to the same URL successfully. Which of the following is the MOST likely cause on the affected workstation?",
    simplified_text:
      "Browser shows ERR_CONNECTION_REFUSED for an internal HTTPS site. DNS resolves correctly. Ping works. Port 443 test fails. Another PC connects fine. What is wrong on this PC?",
    options: [
      "A. The internal web server at 10.50.0.88 has its firewall configured to block the affected workstation's specific IP address; the server allows other workstations but has a host-based firewall rule denying this IP",
      "B. Windows Defender Firewall or a third-party security product on the affected workstation is blocking outbound TCP connections to port 443 for the specific destination IP or hostname 10.50.0.88; since the server is reachable via ping (ICMP) but TCP 443 is refused from this specific machine, a local outbound firewall rule or security policy is the most targeted explanation",
      "C. The HTTPS certificate on the intranet server uses an internal CA; the affected workstation does not have the internal CA root certificate in its Trusted Root Certification Authorities store, causing the connection to be refused before TLS negotiation completes",
      "D. The affected workstation's TCP/IP stack is corrupted; running 'netsh int ip reset' and 'netsh winsock reset' will repair the TCP stack and allow port 443 connections to succeed",
    ],
    correct_answer: "B",
    explanation:
      "ERR_CONNECTION_REFUSED and TCP test failing means the TCP three-way handshake is not completing — the connection attempt is being actively refused (RST packet received or connection dropped). DNS resolves correctly and ICMP (ping) works, so network connectivity and name resolution are functional. The fact that another workstation connects successfully eliminates the server and network as causes — the fault is local to the affected workstation. A Windows Defender Firewall outbound rule or a third-party security product (endpoint protection, DLP agent, web filtering) blocking outbound TCP 443 to this specific server is the most precise local-only explanation. Certificate errors (Option C) produce TLS handshake failures, not TCP connection refusals — the TCP connection would succeed but TLS would fail with a certificate error, not ERR_CONNECTION_REFUSED.",
    keywords: [
      "ERR_CONNECTION_REFUSED",
      "TCP",
      "port 443",
      "Windows Firewall",
      "outbound rule",
      "Test-NetConnection",
      "firewall",
    ],
    estimated_time: 95,
  },

  {
    id: 57,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician discovers that a Windows 10 workstation has joined a workgroup named 'WORKGROUP' instead of the corporate domain 'CORP.LOCAL' as intended. The machine was deployed from a corporate image and should have auto-joined the domain during imaging. The machine has been in use for 2 weeks and has local user accounts set up. The technician needs to join the machine to CORP.LOCAL with minimal disruption to the existing local user data and settings. Which of the following approaches is correct?",
    simplified_text:
      "PC accidentally in a workgroup instead of the corporate domain. Has been in use for 2 weeks with local accounts. How to join the domain with minimal disruption?",
    options: [
      "A. Reimaging the workstation from the corporate image is the only supported method to correctly join a domain; manual domain joins are not supported in corporate environments",
      "B. Join the domain via Settings → System → About → 'Join a domain' (or System Properties → Computer Name → Change → Domain), enter CORP.LOCAL, provide domain admin credentials when prompted, and restart; existing local user data in C:\\Users remains intact; the user will need to log in with their domain account going forward, and their local profile data can be migrated using a tool like USMT or manually copied",
      "C. Use the netdom join command from an elevated command prompt to join the domain silently; this method automatically migrates all local user profiles to domain profiles without any manual data transfer",
      "D. Delete all local user accounts before joining the domain; local accounts prevent domain account creation and will cause profile conflicts if the local username matches the domain username",
    ],
    correct_answer: "B",
    explanation:
      "Joining a domain via System Properties → Computer Name → Change is the standard procedure and does not affect existing local user data. C:\\Users\\[localusername] folders remain completely intact after domain join. The user can continue accessing their local profile data even after joining the domain. After joining, the user logs in with their domain credentials (CORP\\username) which creates a new domain profile (C:\\Users\\CORP\\username or C:\\Users\\username.CORP). Local data can then be migrated manually (copy Desktop, Documents, Downloads etc.) or via Microsoft's User State Migration Tool (USMT). Reimaging is not required. The netdom join command (Option C) joins the computer to the domain but does NOT automatically migrate profiles — that claim is false. Deleting local accounts before joining (Option D) is unnecessary and counterproductive.",
    keywords: [
      "domain join",
      "workgroup",
      "CORP.LOCAL",
      "System Properties",
      "local profile",
      "USMT",
      "domain account",
    ],
    estimated_time: 85,
  },

  {
    id: 58,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a laptop that produces a grinding/clicking noise from the left side of the chassis, which started gradually 3 weeks ago and has been increasing in frequency and volume. The laptop has a traditional spinning HDD. The noise is consistent and rhythmic during file access operations. Running CrystalDiskInfo shows the following S.M.A.R.T. attributes with non-zero raw values: ID 5 (Reallocated Sectors Count) = 47, ID 187 (Reported Uncorrectable Errors) = 12, ID 188 (Command Timeout) = 8, ID 197 (Current Pending Sector Count) = 31. What is the IMMEDIATE priority action?",
    simplified_text:
      "Laptop HDD is making grinding noises for 3 weeks. S.M.A.R.T. shows reallocated sectors, uncorrectable errors, and pending sectors. What is the immediate priority?",
    options: [
      "A. Run chkdsk /f /r on the HDD to repair the bad sectors and reallocate them; this will silence the noise and extend the drive's operational life",
      "B. Run the HDD manufacturer's diagnostic tool to obtain a definitive pass/fail result; share the report with the customer before taking any action",
      "C. Back up all critical user data immediately to an external drive or cloud storage before the HDD fails completely; the S.M.A.R.T. values indicate imminent mechanical failure — the drive WILL fail and data recovery will be expensive or impossible afterward",
      "D. Defragment the HDD to consolidate file fragments and reduce seek operations; the grinding noise is caused by excessive head movement during fragmented reads",
    ],
    correct_answer: "C",
    explanation:
      "The S.M.A.R.T. data presents a clear and urgent picture of imminent drive failure: ID 5 (Reallocated Sectors) = 47 means 47 bad sectors have already been mapped out; ID 197 (Current Pending Sectors) = 31 means 31 additional sectors are waiting to be read and potentially reallocated; ID 187 (Uncorrectable Errors) = 12 means 12 read errors could not be corrected even with error correction; ID 188 (Command Timeout) = 8 means the drive has timed out 8 commands. Combined with grinding noises (indicating mechanical wear of the read/write heads or platters), this drive is in terminal condition. The grinding noise CANNOT be fixed with defragmentation or chkdsk — it is mechanical damage. Running chkdsk at this point risks causing the heads to seek to the bad sectors, potentially triggering a complete head crash. IMMEDIATE data backup is the only correct priority.",
    keywords: [
      "S.M.A.R.T.",
      "reallocated sectors",
      "pending sectors",
      "HDD failure",
      "backup",
      "click of death",
      "grinding",
      "ID 5",
      "ID 197",
    ],
    estimated_time: 85,
  },

  {
    id: 59,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a user who reports that their computer clock consistently runs 8-10 minutes fast per week. The workstation is running Windows 10 and is joined to the corporate domain. The Windows Time service is running and shows the domain controller as its time source. W32tm /query /status shows 'Source: DC01.corp.local' and 'Last Successful Sync Time: 8 hours ago.' The system time is currently 9 minutes fast compared to the atomic clock. The domain controller's time is accurate. Which of the following MOST precisely explains the ongoing clock drift despite apparent NTP synchronization?",
    simplified_text:
      "Domain PC clock drifts 8-10 minutes fast per week despite Windows Time service showing the DC as its source. DC time is accurate. What is causing this?",
    options: [
      "A. The Windows Time service's default synchronization interval for domain members is once per week; 8-10 minutes of drift accumulates over 7 days between syncs, which is within the expected tolerance for the default configuration",
      "B. The motherboard's RTC (Real-Time Clock) crystal oscillator is running fast due to component aging; Windows Time service corrects the displayed time when it syncs but the RTC continues drifting between syncs; the accumulated drift between sync events becomes noticeable as 8-10 minutes per week; replacing the CMOS battery (which powers the RTC) or the motherboard will correct the hardware-level drift",
      "C. The domain controller is not the PDC Emulator FSMO role holder; non-PDC domain controllers do not have accurate time synchronization and should not be used as NTP sources by workstations",
      "D. The workstation's Windows Time service is configured with the 'NT5DS' mode which follows the domain hierarchy; the drift indicates the domain hierarchy has a misconfiguration where the PDC Emulator is not synchronizing with an authoritative external time source",
    ],
    correct_answer: "B",
    explanation:
      "Windows Time Service (W32TM) synchronizes the displayed/OS clock at regular intervals — for domain members, typically every 8 hours. Between sync events, the OS clock is driven by the hardware RTC (Real-Time Clock) on the motherboard. The RTC is a simple crystal oscillator that runs continuously on the CMOS battery. As crystal oscillators age or run at temperatures outside their optimal range, their frequency deviates from the nominal value — causing the clock to run fast or slow. W32TM corrects the displayed time at each sync, but the underlying RTC continues running fast. With syncs every 8 hours and 8-10 minutes/week drift, that's approximately 2.3 minutes of drift per 8-hour sync interval — well within what a degraded crystal produces. CMOS battery replacement addresses the power, and if the crystal itself is out of spec, motherboard replacement is needed.",
    keywords: [
      "RTC",
      "clock drift",
      "W32TM",
      "Windows Time",
      "crystal oscillator",
      "CMOS battery",
      "NTP",
      "domain time",
    ],
    estimated_time: 95,
  },

  /* =====================================================
   exam1.js CONTINUATION — Questions 60 to 90
   Paste this BELOW the opening section in exam1.js,
   replacing the incomplete Question 60 entry.
   The full Question 60 starts here.
   ===================================================== */

  {
    id: 60,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A helpdesk technician receives a report from a user that their Windows 11 laptop touchscreen is completely unresponsive. The touchscreen was working fine until the user connected the laptop to an external monitor via USB-C (DisplayPort Alt Mode) and docked it in clamshell mode (lid closed). After opening the laptop lid and disconnecting the dock, the touchscreen remains unresponsive. The mouse and keyboard work normally. Device Manager shows 'HID-compliant touch screen' with error code 10 (device cannot start). The technician restarts the laptop — the touchscreen still shows error code 10. Which of the following is the MOST likely cause and correct resolution?",
    simplified_text:
      "Touchscreen shows Device Manager error code 10 after docking with lid closed. Error persists after undocking and reboot. Mouse and keyboard work. What is wrong?",
    options: [
      "A. The touchscreen digitizer was physically damaged when the laptop was closed in clamshell mode; the pressure on the closed lid damaged the digitizer's flexible connector",
      "B. When the laptop operated in clamshell mode the OS disabled the internal display and its associated HID touchscreen device; a Windows power or display driver state corruption has left the touch HID device in a failed state; uninstalling the HID-compliant touch screen device in Device Manager and scanning for hardware changes will force re-enumeration and reload the driver cleanly",
      "C. The USB-C dock's DisplayPort Alt Mode negotiation permanently reconfigured the USB-C controller's pin assignments, disabling the I2C bus that the touchscreen uses; the dock must be reconnected to restore the I2C configuration",
      "D. Windows 11 has a known bug where clamshell mode permanently disables the touchscreen until a full OS reinstallation is performed",
    ],
    correct_answer: "B",
    explanation:
      "Error code 10 in Device Manager means 'This device cannot start' — a driver or hardware initialization failure, not a missing driver. Since the touchscreen worked before clamshell docking and all other HID devices work normally, hardware damage is unlikely. When Windows enters clamshell mode it disables the internal display pipeline including the touch digitizer's HID interface. A bug in the display driver or power state handler can leave the HID touch device in a failed initialization state after undocking. Uninstalling the HID-compliant touch screen entry in Device Manager (right-click → Uninstall device, do NOT delete driver) and then Action → Scan for hardware changes forces Windows to re-enumerate the device and re-run the driver initialization sequence from scratch, which resolves the stuck failed state without any physical repair.",
    keywords: [
      "touchscreen",
      "error code 10",
      "HID",
      "clamshell",
      "Device Manager",
      "re-enumerate",
      "display driver",
      "docking",
    ],
    estimated_time: 95,
  },

  {
    id: 61,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is investigating a workstation where Microsoft Edge and Google Chrome both display a security warning on every HTTPS website visited: 'Your connection is not private — NET::ERR_CERT_AUTHORITY_INVALID.' Internet Explorer (legacy) visits the same sites without warnings. Examining one of the flagged certificates in Chrome reveals the issuer is 'CorporateSSLInspect CA' rather than the expected public CA. Other workstations on the same network have no warnings. The affected workstation recently had its OS reinstalled from a USB drive obtained from an unofficial source. Which of the following MOST precisely identifies the cause?",
    simplified_text:
      "Every HTTPS site shows certificate errors on Chrome and Edge. Cert issuer shows a corporate SSL inspection CA. Other PCs are fine. OS was recently reinstalled from unofficial source. What is happening?",
    options: [
      "A. The corporate proxy server is performing SSL/TLS inspection (man-in-the-middle) and re-signing all HTTPS traffic with its own CA certificate; other workstations accept this because the corporate SSL inspection CA is in their Trusted Root store via Group Policy, but this workstation's unofficial OS reinstall did not receive the Group Policy-distributed CA certificate",
      "B. The unofficial OS installation USB contained malware that installed a rogue CA certificate into the system's Trusted Root store and is intercepting all HTTPS traffic; removing the rogue CA and performing a clean OS reinstall is required",
      "C. Chrome and Edge use their own certificate stores separate from Windows; the reinstalled OS's Windows certificate store is corrupt and needs to be repaired using certutil -repairstore",
      "D. The workstation's system date is incorrect causing all TLS certificates to appear invalid; Edge and IE use different clock sources explaining why IE shows no errors",
    ],
    correct_answer: "A",
    explanation:
      "SSL inspection (HTTPS inspection / TLS interception) is a common corporate security control where a proxy re-encrypts HTTPS traffic using an internal CA certificate, allowing inspection of encrypted content. The corporate CA certificate is distributed to all managed workstations via Group Policy so browsers trust the intercepted certificates. When this workstation was reinstalled from an unofficial source, it lost its domain membership and Group Policy application, meaning it never received the corporate SSL inspection CA certificate in its Trusted Root store. Chrome and Edge therefore correctly display warnings because the issuer ('CorporateSSLInspect CA') is not in their trusted roots. Internet Explorer uses the Windows certificate store which may have a cached or pre-existing copy. The fix: rejoin the domain and apply Group Policy to distribute the corporate CA certificate, or manually import the CA certificate.",
    keywords: [
      "SSL inspection",
      "TLS interception",
      "corporate proxy",
      "CA certificate",
      "Group Policy",
      "Trusted Root",
      "NET::ERR_CERT_AUTHORITY_INVALID",
    ],
    estimated_time: 100,
  },

  {
    id: 62,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a Windows 10 workstation that intermittently loses mapped network drives (Z: and Y:) after the user logs in. The drives are mapped via a Group Policy logon script. Sometimes both drives map correctly; sometimes neither maps; sometimes only one maps. The user's login time is approximately 45-60 seconds, which the technician notes is longer than typical. Event Viewer shows Event ID 1085 in the Group Policy operational log: 'Windows failed to apply the Group Policy Scripts settings.' Which of the following is the MOST likely root cause?",
    simplified_text:
      "Mapped drives from Group Policy logon script work inconsistently. Login takes 45-60 seconds. Event 1085 shows Group Policy Scripts failed. What is the root cause?",
    options: [
      "A. The network drives Z: and Y: point to shares that do not exist; the shares were deleted and the Group Policy object needs to be updated with the correct UNC paths",
      "B. The logon script runs before the network is fully available at login; the 45-60 second login time indicates slow network negotiation, and the script's UNC path connections fail when the network interface has not yet received a valid IP address or established domain connectivity at the time the script executes; enabling 'Always wait for the network at computer startup and logon' Group Policy setting resolves race conditions between logon scripts and network availability",
      "C. The Group Policy logon script has a syntax error that causes it to fail randomly depending on which domain controller processes the login; update the script syntax and replicate to all domain controllers",
      "D. The user does not have NTFS read permissions on the SYSVOL share where the logon script is stored; intermittent access is caused by Kerberos ticket caching that sometimes provides access before the ticket expires",
    ],
    correct_answer: "B",
    explanation:
      "Event ID 1085 with 'Group Policy Scripts' failure, combined with inconsistent drive mapping and slow login times, is the classic signature of a network-not-ready race condition. At login, Windows processes Group Policy and runs logon scripts while simultaneously negotiating network connectivity (DHCP, DNS, domain authentication). On slow network links or with overloaded DHCP/DNS infrastructure, the network may not be fully operational by the time the logon script attempts to connect to UNC paths. The script sometimes succeeds (network is ready) and sometimes fails (script runs before network is ready). Enabling the 'Always wait for the network at computer startup and logon' policy (Computer Configuration → Administrative Templates → System → Logon) forces Windows to wait for full network availability before processing logon scripts, eliminating the race condition.",
    keywords: [
      "Group Policy",
      "logon script",
      "mapped drives",
      "Event 1085",
      "network ready",
      "race condition",
      "SYSVOL",
      "wait for network",
    ],
    estimated_time: 100,
  },

  {
    id: 63,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a critical incident where a Windows Server 2022 system volume has become read-only unexpectedly during business hours. Applications are crashing because they cannot write to the C: drive. The server's RAID controller event log shows: 'Physical disk predictive failure — Bay 2' logged 4 hours before the volume went read-only. The RAID array is configured as RAID 1 (mirrored pair, 2 disks). No rebuild was initiated. Which sequence of events MOST accurately explains the read-only volume?",
    simplified_text:
      "Server C: drive went read-only during business hours. RAID 1 array has a predictive failure on one disk logged 4 hours earlier. What sequence of events caused the read-only state?",
    options: [
      "A. The RAID 1 array completed a scheduled consistency check that found mismatched data between the two mirrors and placed the volume in read-only mode pending administrator verification of which mirror is authoritative",
      "B. The disk in Bay 2 degraded from predictive failure to actual failure; with a 2-disk RAID 1 array now running on a single disk, the RAID controller detected I/O errors on the failing disk's reads and the Windows disk subsystem transitioned the volume to read-only mode to prevent further write operations that could result in data corruption on the remaining single disk",
      "C. The predictive failure alert triggered an automatic RAID rebuild which temporarily places the volume in read-only mode during the rebuild process to ensure data consistency on the new target disk",
      "D. The RAID controller's battery-backed write cache discharged completely 4 hours ago (coinciding with the predictive failure alert timing) causing the controller to disable write-back caching and switch to write-through mode which Windows interprets as a read-only condition",
    ],
    correct_answer: "B",
    explanation:
      "RAID 1 provides redundancy — it can sustain one disk failure while remaining online. However the sequence here is: predictive failure logged (disk degrading) → disk fails completely → RAID 1 now has only one member. Windows tracks disk health through the RAID controller's interface. When the RAID controller reports escalating I/O errors on the degraded array (now running on a single disk with potential additional errors), Windows' disk error handling can transition the volume to read-only to protect data integrity — preventing writes from being lost if the remaining disk also fails. This is a protective mechanism. The immediate action is: confirm Bay 2 disk has fully failed, hot-swap with a replacement disk, allow the RAID to rebuild, and then bring the volume back to read-write. Data should be intact on the surviving disk.",
    keywords: [
      "RAID 1",
      "predictive failure",
      "read-only volume",
      "disk failure",
      "RAID controller",
      "mirror",
      "data protection",
    ],
    estimated_time: 100,
  },

  {
    id: 64,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is performing scheduled maintenance on a workstation and discovers that Windows Defender Antivirus has been showing 'Threat service has stopped. Restart it now' in the Windows Security Center for the past 6 days. Clicking 'Restart now' clears the message temporarily, but within 24 hours the message returns. The Windows Defender Antivirus Service (WinDefend) shows as 'Running' in Services.msc. Real-time protection appears enabled in the Windows Security app. A full scan initiated from the Windows Security app completes without error and finds no threats. Which of the following MOST accurately describes this situation?",
    simplified_text:
      "Windows Defender shows 'threat service stopped' repeatedly but the service shows Running and scans complete normally. What is happening?",
    options: [
      "A. A third-party antivirus product is installed and running alongside Windows Defender; Windows Security Center is detecting the coexistence conflict and generating the incorrect threat service stopped message as a coexistence warning",
      "B. The Windows Security Center notification component (SecurityHealthService) has become desynchronized from the actual WinDefend service state; the notification is a stale cached status from 6 days ago when Defender may have briefly stopped during an update; the service itself is functional as evidenced by successful scans",
      "C. Windows Defender has detected a rootkit that is hiding itself from the full scan but interfering with the real-time protection engine; the 'threat service stopped' message is generated when the rootkit temporarily kills the Defender process",
      "D. The WinDefend service is configured to start manually instead of automatically; it starts when triggered by the Security app but stops automatically after idle periods, generating the repeated message",
    ],
    correct_answer: "B",
    explanation:
      "Windows Security Center (SecurityHealthService) maintains its own status cache that updates asynchronously from the actual service states. When WinDefend briefly stopped during an automatic definition update 6 days ago, SecurityHealthService recorded a 'stopped' status. If SecurityHealthService's cache refresh mechanism is malfunctioning (corrupted health registration data), it continues displaying the stale 'stopped' status even though WinDefend restarted successfully and is running normally. The evidence supports this: service shows Running, scans complete successfully (real-time engine is functional), and clicking Restart Now clears it temporarily (refreshes the cache). The fix is to reset Windows Security Center: run 'wsreset.exe' or re-register the WindowsDefender app package via PowerShell. A rootkit (Option C) would more likely cause scan failures, not successful completion.",
    keywords: [
      "Windows Defender",
      "SecurityHealthService",
      "Windows Security Center",
      "WinDefend",
      "status cache",
      "threat service",
      "stale status",
    ],
    estimated_time: 95,
  },

  {
    id: 65,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is called to investigate a workstation where the user reports that after upgrading from a 1080p monitor to a 4K monitor, some applications display correctly at the 4K resolution while others appear blurry and scaled as if still at 1080p. The new monitor is set to its native 3840×2160 resolution. Display scaling is set to 150% (the Windows recommended setting). The blurry applications include a legacy accounting application (32-bit, last updated 2016) and a CAD viewer tool (64-bit, last updated 2019). Microsoft Edge and modern applications display sharply. Which of the following MOST accurately explains the blurriness in the legacy applications?",
    simplified_text:
      "After upgrading to 4K monitor some apps are blurry and others are sharp. Legacy 32-bit apps look blurry. Modern apps look fine. Display scaling at 150%. Why?",
    options: [
      "A. Legacy applications are limited to 1080p rendering by their 32-bit memory address space; 64-bit applications can render at 4K but 32-bit applications cannot address enough memory to hold a 4K framebuffer",
      "B. The legacy and older 64-bit applications are DPI-unaware or System DPI-aware but not Per-Monitor DPI-aware (PMv2); Windows renders them at 100% scale (1080p equivalent) internally and then upscales the result to 150% for display on the 4K monitor, producing the blurry appearance; modern DPI-aware applications render natively at the scaled resolution producing sharp output",
      "C. The applications require DirectX 12 to render at 4K resolution; legacy applications using DirectX 9 or OpenGL are rendered at 1080p by the GPU and upscaled by the display driver",
      "D. The 150% display scaling setting is incompatible with 32-bit applications; changing display scaling to 100% will make all applications render sharply at native 4K resolution",
    ],
    correct_answer: "B",
    explanation:
      "Windows DPI awareness levels determine how applications handle high-DPI displays. DPI-unaware applications: Windows renders them at 96 DPI (100% scale) into a virtual framebuffer, then bitmap-scales that framebuffer to the display's actual DPI — this upscaling produces blurriness. System DPI-aware applications: aware of the primary monitor's DPI at launch but cannot adapt to per-monitor DPI changes. Per-Monitor DPI-aware (PMv2): modern applications that render correctly at each monitor's actual DPI. Legacy applications from 2016 and 2019 are typically DPI-unaware or System DPI-aware. Modern Edge uses PMv2 and renders natively at the scaled resolution. The workaround is to right-click the application's shortcut → Properties → Compatibility → 'Change high DPI settings' → Override high DPI scaling behavior → Application (forces the app to handle its own scaling), which often reduces blurriness for older applications.",
    keywords: [
      "DPI awareness",
      "Per-Monitor DPI",
      "4K",
      "display scaling",
      "legacy application",
      "blurry",
      "PMv2",
      "high DPI",
    ],
    estimated_time: 95,
  },

  {
    id: 66,
    type: "MCQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to a report that a workstation cannot activate Windows 11 Pro. The machine displays 'Windows is not activated — We can't activate Windows on this device because you don't have a valid digital license or product key.' The machine is corporate domain-joined and should use KMS (Key Management Service) activation. Running 'slmgr /dlv' shows the license status as 'Notification mode' and the KMS server as 'kms.corp.local:1688.' Running 'slmgr /skms kms.corp.local' and then 'slmgr /ato' returns error 0x8007232B: 'DNS name does not exist.' Pinging kms.corp.local resolves successfully to 10.50.0.5. Test-NetConnection kms.corp.local -Port 1688 returns TcpTestSucceeded: True. Which of the following MOST precisely identifies the cause of the activation failure?",
    simplified_text:
      "KMS activation fails with error 0x8007232B 'DNS name does not exist.' But kms.corp.local resolves via ping and port 1688 is reachable. What is wrong?",
    options: [
      "A. The KMS host at kms.corp.local does not have the correct KMS host key installed for Windows 11 Pro; it can only activate earlier Windows versions",
      "B. Error 0x8007232B specifically means Windows cannot find the KMS host via DNS SRV record lookup (_VLMCS._TCP.corp.local); despite kms.corp.local resolving as an A record and port 1688 being reachable, the activation client uses DNS SRV record autodiscovery by default and is failing because the SRV record does not exist in DNS; since the manual SKMS command was also used and still fails, the KMS service on 10.50.0.5 may not be running or is not responding on port 1688 correctly despite TCP connection succeeding",
      "C. The workstation's volume license key (GVLK) for Windows 11 Pro has not been installed; run 'slmgr /ipk [Windows 11 Pro GVLK]' to install the correct generic volume license key before KMS activation will work",
      "D. The KMS server requires the workstation to be on the same subnet; the workstation is on a different subnet from kms.corp.local and KMS activation does not traverse routers",
    ],
    correct_answer: "C",
    explanation:
      "Error 0x8007232B is misleadingly named 'DNS name does not exist' but in KMS context it means the KMS activation attempt failed, which can occur when the workstation does not have the correct Generic Volume License Key (GVLK) installed. Windows volume license editions should have GVLKs pre-installed, but if the machine was imaged incorrectly, upgraded from a retail edition, or had its key changed, the GVLK may be absent or incorrect. Since ping and TCP 1688 connectivity both work — the network path to KMS is confirmed — the issue is the client-side key, not DNS or network. Running 'slmgr /ipk [Windows 11 Pro GVLK from Microsoft's published list]' installs the correct generic key, after which 'slmgr /ato' will successfully contact the KMS server and activate.",
    keywords: [
      "KMS",
      "activation",
      "0x8007232B",
      "GVLK",
      "slmgr",
      "volume license",
      "Windows 11",
      "DNS SRV",
    ],
    estimated_time: 95,
  },

  /* ==========================================
   MOBILE DEVICES  (MCQ 67–80)
   ========================================== */
  {
    id: 67,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A corporate IT administrator is responding to a complaint from an employee whose company-issued iPhone 15 Pro running iOS 17 will not connect to the corporate Exchange email server after the administrator deployed a new MDM configuration profile that enforces a minimum passcode length of 8 characters, passcode complexity (alphanumeric), and a maximum passcode age of 90 days. The employee's current device passcode is a 6-digit numeric PIN set 45 days ago. The MDM profile shows as installed successfully on the device. The Exchange ActiveSync profile also shows installed. The Mail app shows 'Cannot Get Mail — The server rejected the request.' Which of the following MOST precisely explains the failure?",
    simplified_text:
      "iPhone with 6-digit PIN can't get corporate email after MDM pushed 8-char alphanumeric passcode policy. MDM and Exchange profiles show installed. What is wrong?",
    options: [
      "A. The Exchange ActiveSync profile was deployed before the passcode policy profile; the ordering conflict causes both profiles to fail silently",
      "B. The iOS MDM passcode policy requires the user to update their passcode to meet the new requirements before managed apps (including Mail with the Exchange profile) are granted access to corporate resources; the device is in a grace period but the Exchange server's ActiveSync policy is enforcing compliance before allowing email synchronization",
      "C. The iPhone 15 Pro does not support alphanumeric passcodes; Apple restricts complex passcodes to iPad models only",
      "D. The MDM profile conflicts with the Exchange ActiveSync policy because both are attempting to manage passcode settings; the conflict causes both to fail and must be resolved by removing the Exchange passcode policy and using only the MDM profile",
    ],
    correct_answer: "B",
    explanation:
      "When an MDM passcode compliance policy is deployed that is stricter than the device's current passcode, iOS enters a compliance grace period where the user is notified to update their passcode. During this grace period, the device is flagged as non-compliant. Exchange ActiveSync has its own compliance enforcement — if the Exchange server is configured to require devices to meet minimum security policies (which mirrors or enforces the MDM settings), it will block email access for non-compliant devices. The employee's 6-digit numeric PIN (45 days old) does not meet the new 8-character alphanumeric requirement. The Exchange server correctly rejects the ActiveSync connection until the employee updates their passcode to comply with the new policy. The fix: the employee must update their device passcode to an 8+ character alphanumeric code.",
    keywords: [
      "MDM",
      "passcode policy",
      "Exchange ActiveSync",
      "compliance",
      "iOS",
      "alphanumeric",
      "grace period",
      "non-compliant",
    ],
    estimated_time: 95,
  },

  {
    id: 68,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting an Android smartphone where the user reports that GPS navigation works perfectly outdoors but completely fails to acquire a position fix when inside any building, including large open-plan spaces with skylights. The GPS status app shows between 8-12 satellites visible with signal strengths of 20-28 dBHz outdoors, and 0 satellites visible indoors. Other users in the same building with different Android phones show 3-5 satellites at 15-22 dBHz indoors. The affected phone has a protective case and the GPS antenna area is confirmed unobstructed. The phone is 3 years old. Which of the following MOST accurately explains the discrepancy?",
    simplified_text:
      "Phone's GPS sees 8-12 satellites outdoors but 0 indoors. Other phones see 3-5 indoors in the same building. Case is not blocking GPS. What is wrong with this phone?",
    options: [
      "A. The phone's GPS chip has degraded sensitivity due to age and component wear; the GPS receiver's noise figure has increased over 3 years of operation, reducing its minimum detectable signal threshold; signals that penetrate buildings (typically 10-20 dB weaker than open sky) fall below this degraded threshold while stronger outdoor signals remain detectable",
      "B. The phone's GPS is configured to use GPS-only mode without GLONASS, Galileo, or BeiDou augmentation; other phones use multi-constellation GNSS which provides more satellites and better indoor penetration",
      "C. The building's concrete and steel structure completely blocks all GPS signals including for the other phones; the 3-5 satellite readings on other phones are false positives from AGPS (Assisted GPS) using cell tower triangulation rather than actual satellite reception",
      "D. The phone's GPS antenna has a broken ground plane connection causing it to function only in direct line-of-sight conditions with high signal strength but losing lock immediately when signals attenuate",
    ],
    correct_answer: "A",
    explanation:
      "GPS signals are extremely weak (approximately -130 dBm in open sky) and building materials attenuate them by 10-30 dB depending on construction. A GPS receiver's ability to detect these attenuated indoor signals depends on its sensitivity (noise figure and signal processing gain). Over 3 years of normal operation, GPS RF front-end components (particularly LNAs — Low Noise Amplifiers) can degrade slightly, increasing the receiver's noise figure by a few dB. A 3-5 dB increase in noise figure shifts the minimum detectable signal threshold upward, causing signals that are perfectly detectable outdoors (strong) to fall below the detection floor indoors (attenuated). This explains why other newer phones detect 3-5 satellites indoors (their receivers are more sensitive) while the 3-year-old phone detects none — the same signals are present but below its degraded detection threshold.",
    keywords: [
      "GPS",
      "sensitivity",
      "noise figure",
      "LNA",
      "satellite",
      "indoor GPS",
      "signal attenuation",
      "GNSS",
    ],
    estimated_time: 100,
  },

  {
    id: 69,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A mobile device administrator is deploying 150 Android tablets for warehouse workers using Android Enterprise Fully Managed Device (COBO) enrollment. The tablets are to be pre-configured before distribution and must: launch a single inventory management application on boot, prevent users from exiting the application or accessing any other device functionality, prohibit installation of any other applications, and survive a factory reset without losing the COBO enrollment. The administrator needs the tablets to re-enroll automatically if factory reset. Which Android Enterprise feature set achieves ALL of these requirements?",
    simplified_text:
      "Need Android tablets that auto-launch one app, prevent exit, block other apps, and survive factory reset re-enrolling automatically. What features achieve all of this?",
    options: [
      "A. Android Kiosk Mode (Single App Kiosk via MDM) combined with Zero-Touch Enrollment; Kiosk Mode locks the device to a single app with no system UI access, and Zero-Touch Enrollment ensures automatic re-enrollment after factory reset using pre-configured enrollment credentials stored in Google's Zero-Touch portal",
      "B. Android Enterprise Work Profile with App Pinning; Work Profile separates corporate apps from personal use, and App Pinning locks the screen to a single app until the user enters their PIN",
      "C. Android Device Owner mode with the application set as the Device Policy Controller; this makes the inventory app responsible for all device management decisions and prevents MDM control",
      "D. Google Play Protect with Managed Google Play; Play Protect prevents installation of unauthorized apps and Managed Google Play restricts available apps to the approved catalog",
    ],
    correct_answer: "A",
    explanation:
      "The requirements map precisely to two features: (1) Single App Kiosk Mode — in Android Enterprise Fully Managed Device (COBO), the MDM can configure Kiosk Mode which locks the device to a single approved application, hides the system UI (status bar, navigation buttons), and prevents access to any other functionality. The user cannot exit the kiosk app without MDM authorization. (2) Android Zero-Touch Enrollment — Google's Zero-Touch program allows enterprises to register device IMEIs/serial numbers in the Zero-Touch portal. After any factory reset, the device automatically contacts Google servers and enrolls with the configured MDM using the pre-registered credentials — preventing factory reset as an escape from management. Work Profile (Option B) allows personal use and app pinning is user-defeatable. Option C incorrectly describes the DPC role.",
    keywords: [
      "Android Enterprise",
      "COBO",
      "Kiosk Mode",
      "Zero-Touch Enrollment",
      "single app",
      "factory reset",
      "MDM",
      "IMEI",
    ],
    estimated_time: 100,
  },

  {
    id: 70,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A user's iPhone 14 displays 'SIM Not Supported' immediately after inserting a SIM card from a different carrier. The user's original carrier SIM worked correctly. The phone was purchased directly from the original carrier on a 24-month payment plan with 8 months remaining. The user is travelling internationally and purchased a local SIM card to avoid roaming charges. Which of the following MOST accurately explains this situation and the available options?",
    simplified_text:
      "iPhone shows 'SIM Not Supported' with a foreign carrier SIM. Phone was bought on a 24-month payment plan with 8 months remaining. What is happening and what can be done?",
    options: [
      "A. The iPhone 14 hardware does not support international SIM cards; only carrier-branded SIM cards from the original country of purchase are compatible with the device's baseband firmware",
      "B. The iPhone is carrier-locked; devices purchased on installment plans are typically SIM-locked to the original carrier until the payment plan is completed or an unlock is requested and approved; the user can contact the original carrier to request an unlock (some carriers require the plan to be paid off, others unlock after a period of time) or use the phone's eSIM functionality if an international eSIM plan is available",
      "C. The local SIM card is incompatible because it uses a nano-SIM form factor while the iPhone 14 requires a micro-SIM",
      "D. The iPhone's IMEI has been blacklisted by the original carrier for non-payment; inserting any SIM other than the original will produce this error until the account balance is cleared",
    ],
    correct_answer: "B",
    explanation:
      "Carrier locking is a standard practice where carriers lock devices sold on installment plans to their network using software in the baseband firmware. This prevents customers from switching carriers before completing their payment obligation. With 8 months remaining on a 24-month plan, the device is almost certainly still locked. The 'SIM Not Supported' message is the standard iOS message for a SIM-locked device rejecting an unauthorized carrier SIM. Options: (1) Contact the original carrier — many carriers will unlock the device after a portion of the plan is paid or if the full remaining balance is paid; (2) Use an international roaming plan on the original SIM; (3) Use an international eSIM plan — iPhone 14 supports eSIM and some carriers offer international eSIM plans that can be added without replacing the physical SIM; (4) Pay off the remaining balance and request an unlock.",
    keywords: [
      "carrier lock",
      "SIM lock",
      "installment plan",
      "iPhone",
      "eSIM",
      "SIM Not Supported",
      "unlock",
      "baseband",
    ],
    estimated_time: 85,
  },

  {
    id: 71,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a corporate Android smartphone where the user reports that after a recent app update to the corporate CRM application, the app crashes immediately on launch with the error 'App keeps stopping.' The crash occurs on the user's Samsung Galaxy S23 (Android 14) but not on test devices running Android 12. The IT team has confirmed the app was updated from version 3.1.2 to 3.2.0. Other apps on the user's device work normally. Clearing the CRM app's cache does not resolve the issue. Which of the following is the MOST systematic approach to isolate the cause?",
    simplified_text:
      "Corporate CRM app crashes after update on Android 14 but not on Android 12 test devices. Cache clear didn't help. What is the most systematic diagnostic approach?",
    options: [
      "A. Perform a factory reset of the Samsung Galaxy S23; app crashes that persist after cache clearing require a full device reset to resolve",
      "B. Systematically isolate the variable: test version 3.2.0 on an Android 14 device (replicate the issue), test version 3.1.2 on the Android 14 device (rule out device-specific hardware fault), check the Android 14 release notes for API behavior changes that could affect the CRM app, and review the app's crash logs via Android Debug Bridge (adb logcat) to identify the specific exception — this isolates whether the fault is the app version, Android 14 API incompatibility, or device-specific configuration",
      "C. Uninstall the update and revert to version 3.1.2 permanently; the new version is incompatible with Android 14 and the development team must release a patch",
      "D. Disable all Samsung-specific Android optimizations (Game Booster, Bixby routines, Samsung Memory Guard) as Samsung's Android 14 modifications are incompatible with third-party enterprise apps",
    ],
    correct_answer: "B",
    explanation:
      "Systematic isolation is the correct approach before drawing conclusions. The known variables are: app version (3.1.2 vs 3.2.0) and Android version (12 vs 14). Testing version 3.2.0 on another Android 14 device confirms whether it's version+Android14 specific or device-specific. Testing version 3.1.2 on the S23 (Android 14) isolates whether Android 14 alone breaks the app or if version 3.2.0 introduced Android-14-incompatible code. ADB logcat captures the Java/Kotlin exception stack trace that precisely identifies what fails (e.g., a deprecated API that Android 14 removed, a permission model change in Android 14, or a null pointer exception in new code). This evidence-based approach gives the development team actionable information for a proper fix rather than permanently reverting to an older version.",
    keywords: [
      "Android 14",
      "app crash",
      "ADB",
      "logcat",
      "API compatibility",
      "systematic isolation",
      "CRM",
      "version testing",
    ],
    estimated_time: 95,
  },

  {
    id: 72,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A technician is assisting a user whose Apple Watch Series 8 has stopped syncing health data to the paired iPhone 14 Pro. Both devices are running current software. The Apple Watch shows a green connection indicator confirming it is paired and connected to the iPhone. The Activity and Health apps on the iPhone show no data updates for the past 4 days. Unpairing and re-pairing the watch resolves the issue temporarily for approximately 12 hours before the sync stops again. iCloud is enabled and the Health data sync to iCloud is confirmed active. Which of the following is the MOST likely cause of the recurring sync failure?",
    simplified_text:
      "Apple Watch stops syncing health data to iPhone every 12 hours. Green connection indicator shows paired. Re-pairing fixes it temporarily. What is the likely cause?",
    options: [
      "A. The Apple Watch's Bluetooth radio is failing; it maintains the pairing connection metadata but the actual Bluetooth data channel used for health sync degrades after 12 hours of operation requiring a reset",
      "B. The iPhone's Health database (healthdb) has become corrupted or locked; re-pairing forces a fresh Health database initialization that works briefly until the iPhone's Health app re-encounters the corrupted data structure and stops accepting new sync writes from the watch",
      "C. The Apple Watch's battery is degrading; health data sync is suspended when the watch battery falls below a threshold to preserve charge, and the 12-hour pattern corresponds to the battery discharge cycle",
      "D. A third-party health application installed on the iPhone has been granted write access to the Health database and is overwriting or locking the health data store, preventing the Apple Watch sync daemon from writing new records after the database lock is acquired",
    ],
    correct_answer: "B",
    explanation:
      "The pattern — re-pairing resolves the issue temporarily then it fails again within 12 hours — is the key diagnostic indicator. Re-pairing forces the Apple Watch to re-establish its sync relationship with the iPhone Health database, effectively resetting the sync state and writing to a fresh portion of the database. The 12-hour cycle before re-failure suggests the iPhone's Health database (stored in ~/Library/Health) is corrupted in a way that allows initial writes after a pairing reset but blocks writes after the sync process encounters the corrupted records. The fix is to back up the Health data, clear the Health database on the iPhone (Settings → Health → Export All Health Data for backup, then delete and reinstall the Health app or restore from a backup), and re-pair the watch. Third-party app conflicts (Option D) are possible but would typically not recover with re-pairing.",
    keywords: [
      "Apple Watch",
      "Health sync",
      "healthdb",
      "database corruption",
      "re-pairing",
      "iPhone",
      "Health app",
      "sync failure",
    ],
    estimated_time: 100,
  },

  {
    id: 73,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A corporate technician is setting up a Mobile Device Management policy for a fleet of iPads used as point-of-sale terminals in a retail environment. The requirements are: the iPad must display only the POS application at all times, employees must not access Safari, App Store, Settings, or any other app, the device must not sleep or lock while on the sales floor, and if the POS app crashes the device must automatically relaunch it. Which iOS MDM feature and configuration combination MOST precisely meets these requirements?",
    simplified_text:
      "iPads need to show only a POS app, never sleep, prevent access to any other app, and auto-relaunch if the app crashes. What MDM feature set achieves this?",
    options: [
      "A. Configure Guided Access on each iPad manually; Guided Access restricts the device to a single app and disables hardware buttons, and auto-sleep can be disabled in Guided Access options",
      "B. Deploy iOS Single App Mode (SAM) via MDM combined with an Always-On display configuration profile and the Autonomous Single App Mode (ASAM) capability enabled in the POS app's entitlements; SAM locks the device to the specified app at the MDM level (surviving reboots), display always-on prevents sleep, and ASAM allows the app to programmatically re-enter Single App Mode if it relaunches after a crash",
      "C. Configure Screen Time with App Limits set to allow only the POS application; Screen Time prevents access to blocked apps and can be password protected to prevent changes",
      "D. Enable iOS Kiosk Mode via the Apple Configurator 2 supervision profile; kiosk mode automatically relaunches crashed apps and disables the home button",
    ],
    correct_answer: "B",
    explanation:
      "The requirements map to specific MDM capabilities: (1) Single App Mode (SAM) — an MDM-controlled lockdown that restricts the device to a single specified application at the system level, surviving reboots and app crashes, configurable remotely across a fleet; (2) Always-On display profile — an MDM-deployed configuration that prevents auto-lock and screen dimming; (3) Autonomous Single App Mode (ASAM) — an iOS entitlement that allows the POS application itself to call UIAccessibility APIs to enter/exit Single App Mode programmatically, enabling automatic re-entry into the locked state if the app crashes and restarts. Guided Access (Option A) is a local device setting requiring manual configuration on each device and is not scalable for a fleet, nor does it support ASAM. Screen Time (Option C) does not provide the full lockdown required.",
    keywords: [
      "Single App Mode",
      "ASAM",
      "MDM",
      "iOS",
      "Guided Access",
      "kiosk",
      "POS",
      "auto-relaunch",
      "supervised",
    ],
    estimated_time: 100,
  },

  {
    id: 74,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A technician is troubleshooting a tablet that will not charge past 2% battery despite being connected to a 65W USB-C PD charger for 4 hours. The tablet shows the charging animation. When the charger is disconnected the tablet shuts off immediately from 2% reported charge. Connecting a different 65W charger produces identical behavior. The USB-C port on the tablet shows no physical damage. The tablet is 3 years old. A replacement battery purchased online and installed by the user one month ago has a claimed capacity of 9,000mAh matching the OEM specification. Which of the following MOST accurately explains this behavior?",
    simplified_text:
      "Tablet charges to only 2% and shuts off immediately when unplugged after 4 hours charging. New battery installed one month ago. USB-C port looks fine. What is wrong?",
    options: [
      "A. The USB-C port's power delivery negotiation circuit is failing; the tablet cannot negotiate above 5V/0.5W from the charger, providing only trickle charge that maintains 2% but cannot charge the battery",
      "B. The aftermarket replacement battery has a significantly lower actual capacity than its claimed 9,000mAh, a non-authentic or incompatible Battery Management System (BMS) chip, or incorrect chemistry parameters that the tablet's charging controller cannot properly charge; the BMS reports 2% state of charge while the battery is actually at maximum charge for this non-compliant cell, and the immediate shutdown when unplugged indicates the battery has near-zero usable energy storage",
      "C. The tablet's charge controller firmware has corrupted battery calibration data and is incorrectly reporting 2% when the battery is actually fully charged; the shutdown when unplugged is caused by the firmware cutting power when it detects the reported SOC below threshold",
      "D. The 65W charger provides too much voltage for the tablet's battery; the charging circuit is limiting charge rate to protect the battery, resulting in only 2% charge after 4 hours",
    ],
    correct_answer: "B",
    explanation:
      "The pattern — 4 hours of charging, only 2% reported, immediate shutdown when disconnected — indicates the battery is not actually storing energy despite the charging animation suggesting current is flowing. The critical timing is the aftermarket battery replacement one month ago. Aftermarket batteries frequently have misrepresented capacity (a 9,000mAh label on a 2,000mAh cell), incompatible or cloned BMS chips that report incorrect state-of-charge values to the device, or cells with chemistry parameters that the OEM charge controller cannot properly charge using its calibrated algorithms. The device's charging controller measures voltage, current, and temperature to estimate SOC — an incompatible BMS can report incorrect values while the actual cell stores minimal charge. The immediate shutdown when unplugged (0 actual stored energy) while showing 2% (BMS reporting error) is the definitive indicator. Replace with a genuine OEM battery.",
    keywords: [
      "aftermarket battery",
      "BMS",
      "state of charge",
      "USB-C PD",
      "battery calibration",
      "replacement battery",
      "charging controller",
    ],
    estimated_time: 100,
  },

  {
    id: 75,
    type: "MCQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A field engineer's rugged Android smartphone is the only communication device available in a remote location with no Wi-Fi or cellular coverage. The engineer needs to transfer a 2GB survey data file from the smartphone to a nearby laptop that also has no internet connectivity. Both devices support Bluetooth 5.0 and Wi-Fi Direct. The engineer attempts to share via Bluetooth but the transfer estimate shows 4.5 hours. Which technology should the engineer use instead and what is the correct mechanism?",
    simplified_text:
      "Need to transfer 2GB file between Android phone and laptop with no internet. Bluetooth shows 4.5 hours. What is the better technology and mechanism?",
    options: [
      "A. Use NFC (Near Field Communication) to transfer the 2GB file; NFC supports file transfer and is significantly faster than Bluetooth for large files",
      "B. Use Wi-Fi Direct; the Android phone creates a direct Wi-Fi peer-to-peer connection with the laptop (no router or internet required), providing theoretical throughput of 250Mbps+ which transfers 2GB in approximately 1-2 minutes rather than 4.5 hours; on Android this is accessible via the Files app share function or apps like ShareIt/Send Anywhere that use Wi-Fi Direct",
      "C. Use Bluetooth 5.0 Long Range mode which increases Bluetooth throughput to 48Mbps, reducing the transfer time to approximately 6 minutes",
      "D. Use USB OTG (On-The-Go) with a USB-A to USB-C adapter to connect the phone directly to the laptop's USB port for the fastest possible transfer",
    ],
    correct_answer: "B",
    explanation:
      "Wi-Fi Direct (IEEE 802.11) creates a direct device-to-device Wi-Fi connection without any access point, router, or internet connectivity required. One device acts as a software access point (Group Owner) and the other connects to it — functioning identically to a normal Wi-Fi connection but peer-to-peer. Wi-Fi Direct uses the same 802.11 PHY layer as regular Wi-Fi, providing 250-1000Mbps throughput depending on supported standards (802.11n/ac/ax). Transferring 2GB at 250Mbps = approximately 64 seconds — transformative versus Bluetooth. NFC (Option A) has a maximum data rate of approximately 424Kbps and is designed for small data exchanges (not large files). Bluetooth 5.0 Long Range (Option C) actually reduces data throughput to extend range — it does not increase throughput to 48Mbps. USB OTG (Option D) would work but requires a physical cable that may not be available.",
    keywords: [
      "Wi-Fi Direct",
      "Bluetooth",
      "file transfer",
      "peer-to-peer",
      "802.11",
      "no internet",
      "throughput",
      "2GB",
    ],
    estimated_time: 85,
  },

  /* ==========================================
   VIRTUALIZATION & CLOUD  (MCQ 76–80 — final 5 MCQ)
   ========================================== */
  {
    id: 76,
    type: "MCQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A virtualization administrator is investigating why snapshots on a VMware vSphere 7 environment are consuming 2.3TB of storage on a datastore that should only have 400GB of delta files based on snapshot age and expected change rate. The snapshots were taken 72 hours ago on three production VMs. The administrator discovers that the three VMs have been running continuously under high I/O workloads since the snapshots were created. The datastore uses thin-provisioned VMDKs. Which of the following MOST accurately explains the excessive snapshot storage consumption?",
    simplified_text:
      "VM snapshots are using 2.3TB instead of expected 400GB after 72 hours. VMs have been under high I/O. What explains the excessive growth?",
    options: [
      "A. The VMware snapshot consolidation process failed after creation, causing duplicate delta files to be written for each VM",
      "B. VMware snapshots use redirect-on-write: every write to the VM's disk after snapshot creation is redirected to a delta (VMDK-delta.vmdk) file rather than the base VMDK; under high I/O workloads all disk writes for 72 hours accumulate in the delta files; for three VMs under heavy I/O for 72 hours, 2.3TB of delta growth represents the cumulative write workload during that period, not just changed unique blocks",
      "C. The thin-provisioned base VMDKs are being converted to thick-provisioned during the snapshot operation, consuming pre-allocated storage equal to the full VMDK size",
      "D. The vSphere 7 snapshot mechanism creates a full clone of each VMDK at snapshot time; the 2.3TB represents the full size of all three VMs' disks multiplied by the snapshot count",
    ],
    correct_answer: "B",
    explanation:
      "VMware snapshots use a redirect-on-write (ROW) mechanism: the base VMDK becomes read-only at snapshot creation, and all subsequent writes go to a separate delta file (redo log). Critically, this captures ALL writes — not just changed unique blocks. If a VM writes 50GB of data in 72 hours, the delta file grows by 50GB regardless of whether that data overwrites previously written data (because the old data must be preserved in case of snapshot reversion). Three production VMs under high I/O for 72 hours generate enormous write volumes. 2.3TB of delta growth for high-I/O VMs is plausible and reflects total write volume, not net data change. This is why VMware best practice is to minimize snapshot duration on production VMs and never leave snapshots active for more than 24-72 hours on high-I/O workloads.",
    keywords: [
      "VMware snapshot",
      "delta VMDK",
      "redirect-on-write",
      "snapshot growth",
      "thin provisioned",
      "high I/O",
      "redo log",
    ],
    estimated_time: 100,
  },

  {
    id: 77,
    type: "MCQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A cloud architect is reviewing an Azure deployment where multiple web application VMs are behind an Azure Load Balancer. During peak traffic, some VMs in the backend pool are receiving significantly more requests than others despite the load balancer being configured for round-robin distribution. Monitoring shows VM1 handling 58% of requests, VM2 handling 28%, and VM3 handling 14%. All VMs have identical specifications and are confirmed healthy by the load balancer health probes. The web application uses HTTPS with session-based authentication using server-side session state stored in local VM memory. Which of the following MOST accurately explains the uneven distribution?",
    simplified_text:
      "Azure Load Balancer set to round-robin but one VM gets 58% of traffic. App uses server-side session state in local memory. What is causing the uneven distribution?",
    options: [
      "A. The Azure Load Balancer's round-robin algorithm distributes new TCP connections evenly but the web application is using persistent HTTP connections (Keep-Alive) that remain established on the initial VM; long-lived Keep-Alive connections from busy clients appear as continuously more traffic on VM1",
      "B. The application's session-based authentication requires session affinity (sticky sessions); clients whose session was established on VM1 are being redirected back to VM1 by the application layer (cookie-based routing or application-level redirect) even though the load balancer itself round-robins new connections, because requests with an existing session token fail on VM2 or VM3 (which have no record of that session) and the application redirects them to VM1 where the session exists",
      "C. Azure Load Balancer's round-robin is weighted by CPU utilization; VM1's lower CPU utilization (from more efficient request handling) causes the balancer to preferentially send it more traffic",
      "D. The health probe interval is too long; VMs 2 and 3 are briefly unhealthy during probe intervals and the load balancer temporarily routes all traffic to VM1 during those windows",
    ],
    correct_answer: "B",
    explanation:
      "This is a classic session affinity problem. Server-side session state stored in local VM memory (not a shared cache like Redis) means session data only exists on the VM that created it. When a user authenticates on VM1 and their session is stored in VM1's memory, subsequent requests from that user with their session cookie will fail on VM2 or VM3 (which have no record of the session), causing a re-authentication redirect or application error. The user's browser/application then returns to VM1 — effectively creating sticky session behavior at the application layer despite round-robin at the load balancer. VM1 accumulates more long-running authenticated sessions over time. The architectural fix is to store session state in a shared external cache (Azure Cache for Redis) so any VM can serve any session, or enable Azure Load Balancer session persistence (Source IP affinity) intentionally.",
    keywords: [
      "session affinity",
      "sticky session",
      "load balancer",
      "session state",
      "round-robin",
      "Azure",
      "Redis",
      "server-side session",
    ],
    estimated_time: 105,
  },

  {
    id: 78,
    type: "MCQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A systems administrator is configuring a Hyper-V host running Windows Server 2022 to support nested virtualization — running VMs inside VMs. The host has an Intel Core i9-12900K processor and 64GB RAM. The administrator creates a Windows Server 2022 guest VM (Level 1 VM) and intends to run a small test lab inside it. When attempting to enable Hyper-V inside the Level 1 VM, the Hyper-V role installation fails with: 'Hyper-V cannot be installed: The processor does not have required virtualization capabilities.' The host's BIOS shows VT-x and VT-d both enabled. Which of the following is the MOST precise cause?",
    simplified_text:
      "Hyper-V inside a VM fails saying processor lacks virtualization capabilities. Host has VT-x enabled. What is wrong?",
    options: [
      "A. Intel Core i9-12900K processors do not support nested virtualization; only Intel Xeon processors support the VT-x2 extension required for level-2 virtualization",
      "B. The Level 1 VM must have nested virtualization explicitly enabled on the Hyper-V host using the PowerShell command 'Set-VMProcessor -VMName [VMName] -ExposeVirtualizationExtensions $true'; without this command the VM's virtual CPU does not expose the VMX (Virtual Machine eXtensions) flag to the guest OS, causing the Level 1 Hyper-V installation to report no virtualization capability",
      "C. Nested virtualization in Hyper-V requires the guest VM to have at least 8 vCPUs assigned; the current VM configuration with fewer vCPUs disables VMX exposure automatically",
      "D. The guest VM operating system must be Windows Server Datacenter edition to enable nested Hyper-V; Windows Server 2022 Standard edition blocks Hyper-V role installation in virtualized environments",
    ],
    correct_answer: "B",
    explanation:
      "Nested virtualization in Hyper-V requires explicit configuration — by default, Hyper-V does not expose the processor's VMX (Intel) or SVM (AMD) virtualization extension flags to guest VMs, because doing so has performance and security implications. The guest OS checks for the VMX CPUID flag to determine if hardware virtualization is available. Without the flag exposed, the guest reports 'processor does not have required virtualization capabilities' even though the host's physical CPU fully supports it. The PowerShell command 'Set-VMProcessor -VMName [VMName] -ExposeVirtualizationExtensions $true' enables the exposure of VMX flags to the specific VM's virtual CPUs. This must be run on the Hyper-V host with the VM powered off. After enabling, the Level 1 VM's Hyper-V role installation will succeed.",
    keywords: [
      "nested virtualization",
      "Hyper-V",
      "ExposeVirtualizationExtensions",
      "VMX",
      "VT-x",
      "PowerShell",
      "Level 1 VM",
      "CPUID",
    ],
    estimated_time: 90,
  },

  {
    id: 79,
    type: "MCQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A cloud security engineer discovers that an S3 bucket named 'corp-internal-reports-2024' in an AWS account is publicly accessible. The bucket contains 3,200 files including quarterly financial reports, HR documents, and contract templates. The bucket policy was recently modified by a junior developer who needed to share a single report with an external auditor. The engineer needs to immediately secure the bucket while ensuring the auditor retains access to their specific report. Which sequence of actions is MOST appropriate?",
    simplified_text:
      "S3 bucket accidentally made public by a developer. Contains sensitive files. Auditor needs access to one specific file. What is the correct sequence to secure it?",
    options: [
      "A. Delete the S3 bucket and recreate it with correct permissions; restore all 3,200 files from the most recent backup; generate a new pre-signed URL for the auditor's specific report",
      "B. Enable S3 Block Public Access at the account level immediately to override the bucket policy and block all public access; then modify the bucket policy to remove public access permissions; then generate a time-limited pre-signed URL for the auditor's specific report file (granting temporary access without making the bucket public); finally review CloudTrail logs to confirm the scope of exposure and notify the data privacy team per incident response procedures",
      "C. Change the bucket name to make it unguessable; security through obscurity prevents unauthorized access while maintaining the current permissions",
      "D. Enable S3 server-side encryption with KMS; encrypting the existing files will prevent unauthorized users from reading the data even though the bucket remains publicly accessible",
    ],
    correct_answer: "B",
    explanation:
      "The correct incident response sequence: (1) Immediately enable S3 Block Public Access at the account level — this overrides all bucket policies and ACLs that grant public access, instantly securing all buckets including this one, without requiring bucket-specific policy changes first; (2) Remove the specific public access permissions from the bucket policy; (3) Generate a pre-signed URL for the auditor's specific file — pre-signed URLs grant time-limited, authenticated access to a specific S3 object using IAM credentials, without requiring the bucket to be public; (4) CloudTrail audit — determine who accessed the bucket during the public exposure window for breach notification purposes. Deleting the bucket (Option A) is destructive and unnecessary. Renaming (Option C) is security theater. Encryption (Option D) protects data at rest but does not block public access.",
    keywords: [
      "S3",
      "public bucket",
      "Block Public Access",
      "pre-signed URL",
      "bucket policy",
      "CloudTrail",
      "incident response",
      "AWS",
    ],
    estimated_time: 100,
  },

  {
    id: 80,
    type: "MCQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A systems administrator is tasked with ensuring that a critical web application hosted on a single EC2 instance achieves high availability. The application must survive an Availability Zone failure and automatically recover without manual intervention, with a Recovery Time Objective (RTO) of 10 minutes. The application is stateless — all session data is stored in Amazon ElastiCache and all persistent data in Amazon RDS Multi-AZ. Which of the following architectures MOST precisely meets the requirements?",
    simplified_text:
      "Need high availability for a stateless web app on AWS with 10-minute RTO that survives AZ failure automatically. What architecture is correct?",
    options: [
      "A. Create an AMI of the EC2 instance and use Amazon EventBridge to trigger a Lambda function that launches a new instance from the AMI if the original instance fails; this achieves RTO of approximately 10 minutes",
      "B. Deploy the EC2 instance in an Auto Scaling Group with a minimum of 2 instances and desired capacity of 2, spanning at least 2 Availability Zones, behind an Application Load Balancer configured with health checks; if one AZ fails, the ASG automatically launches replacement instances in the remaining AZ and the ALB routes traffic only to healthy instances — achieving sub-5-minute automatic recovery without manual intervention",
      "C. Enable EC2 Auto Recovery using CloudWatch alarms; Auto Recovery automatically restores a failed instance in the same AZ within 10 minutes by restarting it on a different physical host",
      "D. Use Amazon Route 53 health checks with failover routing between two EC2 instances in different AZs; when the primary instance fails, Route 53 automatically routes DNS to the secondary instance within the TTL period",
    ],
    correct_answer: "B",
    explanation:
      "The requirements: survive AZ failure (not just instance failure), automatic recovery (no manual intervention), 10-minute RTO. Option C (EC2 Auto Recovery) recovers from instance/hardware failure within the same AZ — it cannot recover from an AZ failure. Option D (Route 53 DNS failover) is limited by DNS TTL propagation (can take minutes to hours) and requires a pre-running secondary instance. Option A (EventBridge+Lambda) has cold-start launch times potentially exceeding 10 minutes plus detection delay. Option B (ASG + ALB across multiple AZs) is the correct HA architecture: the ASG maintains minimum 2 instances across 2+ AZs at all times; if one AZ fails, the ALB immediately stops sending traffic to failed instances (within health check intervals, typically 30-60 seconds) and the ASG launches replacement instances in the surviving AZ — all automatically, meeting the 10-minute RTO comfortably.",
    keywords: [
      "Auto Scaling",
      "ALB",
      "high availability",
      "AZ failure",
      "RTO",
      "EC2",
      "Multi-AZ",
      "health check",
    ],
    estimated_time: 100,
  },

  /* ==========================================
   PBQ SECTION — DRAG-AND-DROP (Questions 81–90)
   15 PBQs total distributed across domains
   ========================================== */
  {
    id: 81,
    type: "PBQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A senior hardware technician is auditing server component failure modes. Match each described symptom or POST behavior to the hardware component MOST likely responsible. Each item has exactly one correct match. The symptoms are designed to be confusable — read carefully.",
    simplified_text:
      "Match each hardware failure symptom to the most likely faulty component.",
    interaction_type: "drag-drop",
    items: [
      "System POST halts at 'CPU Fan Error' despite the fan spinning visibly at correct RPM",
      "RAID array reports 'Foreign configuration detected' after CMOS battery replacement",
      "Server intermittently powers off 45-90 minutes after cold boot regardless of load",
      "PCIe GPU not detected in Device Manager but integrated graphics function normally",
      "Memory test passes but system BSODs with varied codes under AVX-heavy workloads",
    ],
    targets: [
      "Fan header — the fan is connected to a chassis header not monitored by the BIOS; the monitored CPU fan header has no connection",
      "RAID controller NVRAM — the CMOS battery loss cleared the RAID controller's cached array configuration stored in NVRAM",
      "PSU or motherboard VRM — failing power delivery components that stabilize after warmup but fail during cold-power transients",
      "PCIe slot signal integrity fault or CPU-direct PCIe controller failure — GPU works elsewhere but fails in this specific slot/CPU path",
      "CPU cache or VRM — AVX workloads heavily stress CPU cache hierarchy and VRM stability beyond what standard memory tests exercise",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "Fan error despite spinning fan = wrong header monitored. RAID Foreign after CMOS = NVRAM-stored config lost. Intermittent cold-boot shutdown = VRM/PSU cold transient. GPU not detected in specific slot = PCIe path/controller fault. AVX BSODs with clean MemTest = CPU cache/VRM (MemTest doesn't use AVX instruction sets).",
    keywords: [
      "fan header",
      "RAID NVRAM",
      "VRM",
      "PCIe",
      "AVX",
      "CPU cache",
      "POST",
      "CMOS",
    ],
    estimated_time: 120,
  },

  {
    id: 82,
    type: "PBQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer is designing security controls for a corporate network. Match each described network attack or threat to the MOST appropriate mitigation control. Each threat has exactly one correct mitigation.",
    simplified_text:
      "Match each network attack type to the correct mitigation control.",
    interaction_type: "drag-drop",
    items: [
      "An attacker sends gratuitous ARP replies mapping the gateway's IP to their own MAC address to intercept traffic",
      "An attacker connects an unauthorized switch and attempts to become the STP root bridge",
      "An attacker plugs a rogue DHCP server into an access port to hand out malicious default gateway addresses",
      "An attacker sends frames with a double 802.1Q tag to hop from VLAN 10 to VLAN 99",
      "An attacker floods the switch with random source MACs to fill the CAM table and force unicast flooding",
    ],
    targets: [
      "Dynamic ARP Inspection (DAI) — validates ARP packets against the DHCP snooping binding table, dropping spoofed ARP replies",
      "BPDU Guard — disables any access port that receives a BPDU, preventing unauthorized switches from participating in STP",
      "DHCP Snooping — designates trusted ports (uplinks) and untrusted ports (access), dropping DHCP server responses on untrusted ports",
      "Change the native VLAN to an unused dedicated VLAN ID not assigned to any user traffic and enable explicit trunk tagging",
      "Port security with maximum MAC address limit — limits the number of learned MACs per port, triggering violation action when exceeded",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "ARP spoofing→DAI. Rogue STP root→BPDU Guard. Rogue DHCP→DHCP Snooping. VLAN hopping→native VLAN change+explicit tagging. CAM flood→port security MAC limit.",
    keywords: [
      "DAI",
      "BPDU Guard",
      "DHCP Snooping",
      "VLAN hopping",
      "port security",
      "CAM flood",
      "ARP spoofing",
      "native VLAN",
    ],
    estimated_time: 120,
  },

  {
    id: 83,
    type: "PBQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A support engineer is analyzing Windows error codes and event log entries. Match each specific error code or event ID to its precise technical meaning and most appropriate first remediation step.",
    simplified_text:
      "Match Windows error codes and event IDs to their technical meaning and remediation.",
    interaction_type: "drag-drop",
    items: [
      "Event ID 41, Kernel-Power, Task Category 63",
      "BSOD Stop Code: 0x0000007E (SYSTEM_THREAD_EXCEPTION_NOT_HANDLED)",
      "Event ID 7034, Service Control Manager",
      "BSOD Stop Code: 0x000000EF (CRITICAL_PROCESS_DIED)",
      "Event ID 1001, Windows Error Reporting, Fault bucket type 5",
    ],
    targets: [
      "Unclean system shutdown — no clean shutdown was performed before power loss or reset; check PSU, hardware stability, and review preceding events for the cause",
      "A kernel-mode driver threw an unhandled exception; identify the faulting driver from the minidump using WinDbg and update or roll back that specific driver",
      "A service terminated unexpectedly; identify the service name in the event description and investigate why it crashed — check its log file and dependencies",
      "A critical Windows system process (smss, csrss, wininit, etc.) was terminated or crashed; this is a severe OS-level fault — run SFC and DISM, check for rootkits",
      "An application crash has been logged with a fault bucket; use the Application event log entry to identify the faulting module and version for driver or application update",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "KP41=unclean shutdown. 0x7E=kernel driver unhandled exception. SCM 7034=service crash. 0xEF=critical OS process died. WER 1001=application fault bucket logged.",
    keywords: [
      "Kernel-Power 41",
      "0x7E",
      "0xEF",
      "WER",
      "Service Control Manager",
      "BSOD",
      "event log",
      "minidump",
    ],
    estimated_time: 115,
  },

  {
    id: 84,
    type: "PBQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is installing various expansion cards and storage devices into a server. Match each interface or form factor to its correct physical and electrical specification. All five must be correctly matched.",
    simplified_text:
      "Match storage and expansion interfaces to their correct physical and electrical specifications.",
    interaction_type: "drag-drop",
    items: [
      "U.2 (SFF-8639)",
      "SATA Express",
      "OCuLink (SFF-8611)",
      "SAS-4 (SFF-8644)",
      "PCIe Gen 5 x4 M.2 (NVMe)",
    ],
    targets: [
      "2.5-inch enterprise NVMe SSD interface providing 4 PCIe lanes; commonly used in enterprise server drive bays with hot-swap backplane support",
      "Abandoned hybrid interface combining SATA and PCIe on a single connector; offered PCIe Gen 2 x2 but was superseded by M.2 and U.2",
      "External PCIe interface using a compact 4-lane connector; designed for external GPU and high-performance NVMe enclosures",
      "12Gb/s SAS external mini-SAS HD connector; used in SAS JBOD and SAN environments for high-density storage",
      "M.2 2280 slot providing 4 PCIe Gen 5 lanes; theoretical maximum sequential read exceeding 14 GB/s for next-generation NVMe SSDs",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "U.2=enterprise 2.5-inch PCIe NVMe hot-swap. SATA Express=abandoned hybrid now superseded. OCuLink=external compact PCIe connector. SAS-4 SFF-8644=12Gbps mini-SAS HD external. M.2 PCIe Gen5 x4=14GB/s next-gen NVMe.",
    keywords: [
      "U.2",
      "SATA Express",
      "OCuLink",
      "SAS-4",
      "PCIe Gen 5",
      "M.2",
      "NVMe",
      "SFF-8639",
    ],
    estimated_time: 120,
  },

  {
    id: 85,
    type: "PBQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network engineer is reviewing IPv6 address types and their functions. Match each described IPv6 address or prefix to its correct type and operational role.",
    simplified_text:
      "Match IPv6 address types to their correct descriptions and roles.",
    interaction_type: "drag-drop",
    items: [
      "fe80::1/64 assigned automatically to every IPv6-capable interface",
      "ff02::1 used as a destination in router advertisement messages",
      "2001:db8::/32 appearing in documentation and exam question examples",
      "::1/128 used by a host to send traffic to itself",
      "fd00::/8 used for private internal network addressing not routed on the internet",
    ],
    targets: [
      "Link-Local address — automatically configured from the interface MAC using EUI-64; valid only on the local link segment, not routed",
      "All-nodes multicast address — used by routers to send RA (Router Advertisement) messages to all IPv6-enabled nodes on the link",
      "Documentation prefix — reserved by IANA for use in examples and documentation only; never routed on the public internet",
      "IPv6 loopback address — the equivalent of IPv4 127.0.0.1; used for local host self-communication",
      "Unique Local Address (ULA) — the IPv6 equivalent of RFC 1918 private addressing; routable within an organization but not on the global internet",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "fe80::/64=Link-Local. ff02::1=all-nodes multicast. 2001:db8::/32=documentation prefix. ::1=loopback. fd00::/8=Unique Local Address (ULA).",
    keywords: [
      "IPv6",
      "link-local",
      "fe80",
      "multicast",
      "ff02::1",
      "ULA",
      "loopback",
      "documentation prefix",
      "2001:db8",
    ],
    estimated_time: 110,
  },

  {
    id: 86,
    type: "PBQ",
    domain: "Troubleshooting",
    difficulty: "extreme",
    question_text:
      "A technician is responding to various user-reported symptoms. Match each described problem to the MOST accurate root cause from the list. The causes are designed to be closely related — careful reading is required.",
    simplified_text:
      "Match user-reported computer symptoms to their most accurate root cause.",
    interaction_type: "drag-drop",
    items: [
      "Computer runs fine all day but crashes every night at 02:00 with no BSOD",
      "USB 3.0 flash drive achieving only 35 MB/s instead of 200 MB/s on a blue USB port",
      "Laptop battery shows 100% charge but shuts down after 20 minutes of use",
      "All network shares accessible by IP but not by hostname after DNS server IP change",
      "Application prints to PDF but all physical print jobs disappear silently",
    ],
    targets: [
      "Scheduled task or maintenance job (antivirus scan, backup, Windows Update reboot) executing at 02:00 and causing a hard reset rather than controlled shutdown",
      "USB cable is USB 2.0 (lacking SuperSpeed differential pairs) despite having a USB-A connector that fits the blue port; USB 3.0 requires all 9 pins",
      "Battery has degraded actual capacity well below its rated value; the fuel gauge reports 100% of degraded capacity which is only sufficient for 20 minutes of real use",
      "Workstation's DNS client has cached the old DNS server's responses; running ipconfig /flushdns clears the resolver cache and forces re-query to the new DNS server",
      "Printer driver installed on the workstation is corrupted or mismatched; the spooler silently discards jobs that fail the driver rendering stage",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "02:00 crash=scheduled task reboot. 35MB/s USB 3.0 port=USB 2.0 cable missing SuperSpeed pins. Battery 100% but 20min=degraded battery capacity. IP works but hostname fails=DNS cache with old records. Silent print job=corrupt driver rendering failure.",
    keywords: [
      "scheduled task",
      "USB cable",
      "battery degradation",
      "DNS cache",
      "printer driver",
      "ipconfig flushdns",
      "print spooler",
    ],
    estimated_time: 115,
  },

  {
    id: 87,
    type: "PBQ",
    domain: "Mobile Devices",
    difficulty: "extreme",
    question_text:
      "A mobile device administrator is reviewing enterprise mobility management concepts. Match each described MDM or mobile security scenario to the MOST appropriate policy, feature, or technical term.",
    simplified_text:
      "Match mobile device management scenarios to the correct MDM feature or term.",
    interaction_type: "drag-drop",
    items: [
      "Prevent corporate email data from being copied and pasted into a personal notes application on the same device",
      "Ensure a corporate app on an Android device can access a server certificate without the user needing to manually install it",
      "Automatically remove corporate data from an enrolled device after 30 days of no MDM check-in without wiping personal data",
      "Require that a device passes Google's hardware attestation before allowing access to corporate applications",
      "Allow employees to use personal iPhones for work while keeping work and personal data completely separated",
    ],
    targets: [
      "Managed Open In / App Data Sharing restriction — prevents corporate app data from being shared with unmanaged personal apps",
      "MDM certificate distribution profile — pushes the server certificate to the device's keychain making it available to managed apps automatically",
      "Selective wipe / compliance-based conditional wipe — removes only the MDM-managed work container without touching personal apps or data",
      "Android Play Integrity API (formerly SafetyNet) attestation policy — verifies device integrity before granting access to corporate resources",
      "Apple User Enrollment / Android Enterprise Work Profile — creates a cryptographically separated work container on personally-owned devices (BYOD)",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "Copy-paste restriction=Managed Open In. Auto cert push=MDM certificate profile. Selective corporate wipe=conditional selective wipe. Hardware attestation=Play Integrity API. BYOD separation=User Enrollment/Work Profile.",
    keywords: [
      "Managed Open In",
      "certificate profile",
      "selective wipe",
      "Play Integrity",
      "Work Profile",
      "BYOD",
      "MDM",
      "attestation",
    ],
    estimated_time: 120,
  },

  {
    id: 88,
    type: "PBQ",
    domain: "Virtualization & Cloud",
    difficulty: "extreme",
    question_text:
      "A cloud architect is reviewing disaster recovery (DR) terminology and configurations. Match each described DR scenario or metric to its correct technical term or AWS service.",
    simplified_text:
      "Match disaster recovery scenarios and metrics to the correct terms or AWS services.",
    interaction_type: "drag-drop",
    items: [
      "The maximum acceptable time a system can be offline before business impact becomes unacceptable",
      "The maximum acceptable amount of data that can be lost measured in time (e.g., up to 4 hours of transactions)",
      "A DR strategy where a minimal standby environment runs continuously in AWS and scales up rapidly on failover",
      "Continuously replicating an on-premises server to AWS so that failover can occur within minutes with minimal data loss",
      "A DR strategy where full infrastructure is pre-deployed and running in AWS at all times, enabling near-zero RTO and RPO",
    ],
    targets: [
      "RTO (Recovery Time Objective) — the maximum tolerable downtime duration before business functions must be restored",
      "RPO (Recovery Point Objective) — the maximum tolerable data loss window measured backward from the point of failure",
      "Warm Standby DR strategy — a scaled-down but fully functional copy of production runs in AWS; scaled up during a DR event",
      "AWS Elastic Disaster Recovery (DRS) — continuously replicates servers to AWS staging and enables rapid failover to full-scale EC2 instances",
      "Hot Site / Active-Active DR strategy — full production capacity runs simultaneously in the DR site enabling instantaneous failover",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "RTO=maximum downtime tolerance. RPO=maximum data loss tolerance. Warm Standby=scaled-down running copy. AWS DRS=continuous replication. Hot Site=full production running in DR at all times.",
    keywords: [
      "RTO",
      "RPO",
      "warm standby",
      "AWS DRS",
      "hot site",
      "disaster recovery",
      "failover",
      "elastic disaster recovery",
    ],
    estimated_time: 115,
  },

  {
    id: 89,
    type: "PBQ",
    domain: "Networking",
    difficulty: "extreme",
    question_text:
      "A network technician is troubleshooting connectivity issues using systematic OSI model methodology. A workstation cannot access a file share at \\\\192.168.50.100\\data. Match each diagnostic finding to the OSI model layer it confirms as functional or identifies as the fault layer.",
    simplified_text:
      "Match diagnostic findings to the OSI layer they confirm as working or identify as faulty.",
    interaction_type: "drag-drop",
    items: [
      "NIC link light is on and switch port shows Up/Up with correct duplex and speed",
      "ARP resolves 192.168.50.100 to the correct MAC address cc:dd:ee:ff:00:11",
      "Ping to 192.168.50.100 succeeds with 4 replies, average 1ms",
      "Test-NetConnection 192.168.50.100 -Port 445 returns TcpTestSucceeded: True",
      "Access to \\\\192.168.50.100\\data is denied with error 0x80070005 (Access Denied)",
    ],
    targets: [
      "Layer 1 (Physical) confirmed functional — link light and port status confirm physical connectivity",
      "Layer 2 (Data Link) confirmed functional — ARP resolution confirms correct MAC learning and frame forwarding",
      "Layer 3 (Network) confirmed functional — successful ICMP echo confirms IP routing and addressing are correct",
      "Layer 4 (Transport) confirmed functional — TCP port 445 (SMB) accepts connections confirming the service is listening",
      "Layer 7 (Application) fault identified — SMB connection succeeds but access is denied; the issue is authentication permissions or share ACL configuration",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "Link light=L1 physical. ARP resolution=L2 data link. Ping success=L3 network. TCP 445 success=L4 transport. 0x80070005 access denied=L7 application (permissions/auth).",
    keywords: [
      "OSI model",
      "Layer 1",
      "Layer 2",
      "Layer 3",
      "Layer 4",
      "Layer 7",
      "ARP",
      "ping",
      "SMB",
      "access denied",
    ],
    estimated_time: 110,
  },

  {
    id: 90,
    type: "PBQ",
    domain: "Hardware",
    difficulty: "extreme",
    question_text:
      "A technician is disposing of various types of IT equipment at the end of their lifecycle. Match each item to the MOST appropriate and compliant disposal or end-of-life method, considering data security, environmental regulations, and organizational policy.",
    simplified_text:
      "Match IT equipment to the correct compliant disposal method.",
    interaction_type: "drag-drop",
    items: [
      "SSD containing classified government data requiring Controlled Unclassified Information (CUI) handling",
      "Functioning laptop 2 years old with no sensitive data, Windows 11, fully wiped",
      "CRT monitor from 2002 no longer functional",
      "Lithium-Ion battery pack from a corporate laptop",
      "Working enterprise switch 3 years old being replaced by newer model",
    ],
    targets: [
      "Physical destruction per NIST 800-88 guidelines — degaussing is ineffective on SSDs; shredding or disintegration to specified particle size is required for CUI-classified media",
      "Donate to a certified refurbisher or nonprofit organization — functional wiped equipment can be responsibly reused, extending product lifecycle and supporting communities",
      "E-waste recycling facility certified under R2 or e-Stewards standards — CRTs contain hazardous lead in the glass and cadmium; cannot go to landfill",
      "Lithium battery recycling program — Li-Ion batteries contain hazardous materials and must not go to landfill; manufacturer or retailer take-back programs are required by law in many jurisdictions",
      "Sell or donate to another organization via secondary market or broker — functional enterprise equipment retains value; document the data sanitization certificate from the original wipe",
    ],
    correct_mapping: { 0: 0, 1: 1, 2: 2, 3: 3, 4: 4 },
    explanation:
      "CUI SSD=physical destruction per NIST 800-88. Functional wiped laptop=certified refurbisher donation. CRT=R2/e-Stewards e-waste (lead hazard). Li-Ion battery=certified battery recycling (hazmat). Working switch=secondary market with sanitization documentation.",
    keywords: [
      "NIST 800-88",
      "CUI",
      "e-waste",
      "R2",
      "e-Stewards",
      "lithium battery",
      "refurbisher",
      "data sanitization",
      "CRT",
      "disposal",
    ],
    estimated_time: 110,
  },
]; // END OF EXAM_QUESTIONS ARRAY

/* =====================================================
   Verify question count (should be 90)
   Remove this block in production if desired.
   ===================================================== */
if (typeof console !== "undefined") {
  console.log(
    "[exam1.js] Questions loaded:",
    EXAM_QUESTIONS.length,
    "| MCQ:",
    EXAM_QUESTIONS.filter((q) => q.type === "MCQ").length,
    "| PBQ:",
    EXAM_QUESTIONS.filter((q) => q.type === "PBQ").length,
  );
}

window.EXAM_QUESTIONS = EXAM_QUESTIONS;
