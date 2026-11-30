(function () {
    const common = {
        "Home": "الرئيسية",
        "Change Management": "إدارة التغيير",
        "Issue Management": "إدارة المشكلات",
        "Risk Management": "إدارة المخاطر",
        "Main navigation": "التنقل الرئيسي",
        "Copied!": "تم النسخ!",
        "Copy Template": "نسخ النموذج",
        "1": "١",
        "2": "٢",
        "3": "٣",
        "4": "٤",
        "5": "٥",
        "6": "٦"
    };

    const translations = {
        home: {
            "Project Governance Frameworks": "أطر حوكمة المشاريع",
            "Enterprise governance standards covering Change Management, Issue Management, and Risk Management—ensuring controlled scope adjustments, structured issue resolution, and proactive risk monitoring throughout the project lifecycle.": "معايير حوكمة مؤسسية تغطي إدارة التغيير وإدارة المشكلات وإدارة المخاطر، لضمان ضبط تعديلات النطاق، وحل المشكلات بشكل منهجي، ومراقبة المخاطر استباقيًا طوال دورة حياة المشروع.",
            "Standardized workflow for handling scope changes, impact assessments, approvals, schedule updates, and budget control.": "مسار عمل موحّد لمعالجة تغييرات النطاق، وتقييم الأثر، والحصول على الاعتمادات، وتحديث الجداول الزمنية، وضبط الميزانية.",
            "Open Framework": "استعرض الإطار",
            "SLA-based issue triage, escalation process, lifecycle structure, and operational response matrix for critical project blockers.": "فرز المشكلات وفق اتفاقيات مستوى الخدمة، ومسار واضح للتصعيد، ودورة حياة محددة، ومصفوفة استجابة للعوائق الحرجة في المشروع.",
            "Risk identification, probability-impact scoring, response planning, and lifecycle monitoring to protect time, cost, and delivery quality.": "منهجية لتحديد المخاطر، وتقييم احتمالية وقوعها وأثرها، والتخطيط للاستجابة لها، ومتابعتها لحماية الوقت والتكلفة وجودة التسليم."
        },
        change: {
            "Change Management Framework": "إطار إدارة التغيير",
            "Controlling Scope, Schedule, and Budget | Standard Implementation Methodology": "ضبط النطاق والجدول الزمني والميزانية | منهجية التنفيذ القياسية",
            "1. Introduction & Scope Control": "١. مقدمة وضبط النطاق",
            "During any enterprise software implementation, deviations from the initially approved scope (Blueprint/Requirements) are inevitable. However,": "في مشاريع تنفيذ الأنظمة المؤسسية، قد تطرأ مستجدات تختلف عن النطاق المعتمد مبدئيًا (المخطط التمهيدي أو وثيقة المتطلبات). غير أن",
            "uncontrolled changes (Scope Creep) are a primary cause of project failure, delays, and budget overruns.": "التغييرات غير المنضبطة (توسّع النطاق) تُعد من أبرز أسباب تعثّر المشاريع وتأخرها وتجاوز ميزانياتها.",
            "This framework defines a strict, standardized process for how changes are requested, assessed by the technical team, priced, and formally approved.": "يحدد هذا الإطار آلية صارمة وموحّدة لطلب التغييرات، وتقييمها من الفريق الفني، وتقدير تكلفتها، واعتمادها رسميًا.",
            "No changes will be implemented in the system without an approved Change Request (CR) flowing through this exact procedure.": "ولن يُنفّذ أي تغيير في النظام دون طلب تغيير (CR) معتمد يمر عبر هذا الإجراء تحديدًا.",
            "2. Change Execution Workflow & SLAs": "٢. مسار تنفيذ التغيير واتفاقيات مستوى الخدمة",
            "To ensure swift but controlled decision-making, all changes must strictly adhere to the following procedural workflow:": "لضمان سرعة اتخاذ القرار مع الحفاظ على الضوابط، يجب الالتزام الصارم بمسار العمل الإجرائي التالي لجميع التغييرات:",
            "Submission of Change Request (Originator)": "تقديم طلب التغيير (مقدّم الطلب)",
            "The Client or Project Stakeholder identifies a new requirement and submits a formal Change Request using the standard email template (provided below) to the Project Manager and Technical Team.": "يحدد العميل أو أحد المعنيين بالمشروع المتطلب الجديد، ثم يرسل طلب تغيير رسميًا إلى مدير المشروع والفريق الفني باستخدام نموذج البريد القياسي الموضح أدناه.",
            "Impact Assessment (Technical Team)": "تقييم الأثر (الفريق الفني)",
            "SLA: 5 Working Days": "اتفاقية مستوى الخدمة: ٥ أيام عمل",
            "The Technical Team receives the request and analyzes the technical feasibility, system architecture impact, required effort, and budget implications. They document this in an Impact Assessment and determine the cost.": "يستلم الفريق الفني الطلب ويدرس الجدوى الفنية، والأثر على بنية النظام، والجهد المطلوب، وانعكاسات الميزانية، ثم يوثّق ذلك في تقييم الأثر ويحدد التكلفة.",
            "Submission for Approval (To Client PM / Sponsor)": "رفع الطلب للاعتماد (إلى مدير مشروع العميل / الراعي)",
            "The Technical Team sends the completed Impact Assessment, including the revised budget and schedule implications, to the Client Project Manager and/or Project Sponsor for review.": "يرسل الفريق الفني تقييم الأثر المكتمل، متضمنًا التعديلات المقترحة على الميزانية والجدول الزمني، إلى مدير مشروع العميل و/أو راعي المشروع للمراجعة.",
            "Approval and Acceptance (Client PM / Sponsor)": "المراجعة والاعتماد (مدير مشروع العميل / الراعي)",
            "The Client PM or Sponsor reviews the budget and schedule impact. If accepted, they must": "يراجع مدير مشروع العميل أو الراعي أثر التغيير على الميزانية والجدول الزمني. وفي حال القبول، يجب",
            "reply to the Technical Team's impact assessment email": "الرد على رسالة تقييم الأثر المرسلة من الفريق الفني",
            "with a formal written acceptance/approval.": "بقبول وموافقة خطية رسمية.",
            "Charter & Plan Update (Implementation Project Manager)": "تحديث ميثاق المشروع والخطة (مدير مشروع التنفيذ)",
            "Once the approval email is confirmed, it is forwarded to the Implementation Project Manager. The Project Manager formally updates the Project Charter, the Master Project Plan, and the Budget to baseline the new scope.": "بعد تأكيد رسالة الموافقة، تُحال إلى مدير مشروع التنفيذ ليقوم بتحديث ميثاق المشروع وخطة المشروع الرئيسية والميزانية رسميًا واعتماد النطاق الجديد كخط أساس.",
            "Execution & Validation": "التنفيذ والتحقق",
            "The Technical Team executes the change in the system. The new feature/change is then validated by the client during standard User Acceptance Testing (UAT).": "ينفذ الفريق الفني التغيير في النظام، ثم يتحقق العميل من الميزة أو التعديل الجديد خلال اختبار قبول المستخدم القياسي (UAT).",
            "3. Change Request (CR) Email Form": "٣. نموذج البريد الإلكتروني لطلب التغيير (CR)",
            "To initiate step 1 of the workflow, fill in the interactive form below (or leave fields blank to keep placeholders), then copy the generated template or open it directly in your email app.": "لبدء الخطوة الأولى من مسار العمل، أكمل النموذج التفاعلي أدناه (أو اترك الحقول فارغة للاحتفاظ بالنصوص التوضيحية)، ثم انسخ النموذج المُنشأ أو افتحه مباشرة في تطبيق البريد الإلكتروني."
        },
        issue: {
            "Issue Management Framework": "إطار إدارة المشكلات",
            "Systematic Issue Resolution | Standard Implementation Methodology": "معالجة منهجية للمشكلات | منهجية التنفيذ القياسية",
            "1. Overview & Objectives": "١. نظرة عامة وأهداف الإطار",
            "While risks are potential future events,": "بينما تمثّل المخاطر أحداثًا محتملة قد تقع مستقبلًا، فإن",
            "issues are realities currently impacting the project": "المشكلات هي وقائع قائمة تؤثر في المشروع بالفعل",
            ". This framework establishes clear Service Level Agreements (SLAs), strict escalation paths, and categorized routing to ensure the implementation team and client stakeholders resolve roadblocks rapidly—especially during critical phases like Data Migration and UAT—without threatening the project timeline.": ". ويضع هذا الإطار اتفاقيات واضحة لمستوى الخدمة (SLAs)، ومسارات تصعيد صارمة، وتصنيفًا منظمًا لتوجيه البلاغات بما يضمن معالجة العوائق بسرعة من قِبل فريق التنفيذ وأصحاب المصلحة لدى العميل، خصوصًا خلال المراحل الحرجة مثل ترحيل البيانات واختبار قبول المستخدم (UAT)، دون تعريض الجدول الزمني للمشروع للخطر.",
            "2. Issue Classification & Service Level Agreements (SLAs)": "٢. تصنيف المشكلات واتفاقيات مستوى الخدمة (SLAs)",
            "To ensure alignment between Client Process Owners and the Implementation Team, issues must be categorized and prioritized upon submission.": "لضمان المواءمة بين مسؤولي العمليات لدى العميل وفريق التنفيذ، يجب تصنيف المشكلات وتحديد أولويتها فور تسجيلها.",
            "Priority": "الأولوية",
            "Definition (System Context)": "الوصف (ضمن سياق النظام)",
            "Target Response": "الاستجابة المستهدفة",
            "Target Resolution": "المعالجة المستهدفة",
            "Critical": "حرجة",
            "System down (Go-Live phase), complete halt of UAT, or major financial data corruption. Prevents core project progress.": "توقف النظام في مرحلة الإطلاق الفعلي، أو التوقف التام لاختبار قبول المستخدم (UAT)، أو تلف جوهري في البيانات المالية؛ بما يعوق التقدم الأساسي للمشروع.",
            "4 Hours": "٤ ساعات",
            "24 Hours (Requires RCA)": "٢٤ ساعة (يتطلب تحليل السبب الجذري)",
            "High": "عالية",
            "Major module (e.g., Procurement) workflow broken, severely impacting critical deliverables. No workaround exists.": "تعطل مسار العمل في وحدة رئيسية (مثل المشتريات)، بما يؤثر بشدة في المخرجات الحرجة دون وجود حل بديل.",
            "8 Hours": "٨ ساعات",
            "3 Working Days": "٣ أيام عمل",
            "Medium": "متوسطة",
            "Sub-component defect, minor report formatting issue, or manageable data mapping error. Workaround available.": "خلل في مكوّن فرعي، أو مشكلة بسيطة في تنسيق تقرير، أو خطأ محدود في مواءمة البيانات مع توفر حل بديل.",
            "24 Hours": "٢٤ ساعة",
            "10 Working Days": "١٠ أيام عمل",
            "Low": "منخفضة",
            "Cosmetic UI issues, non-critical translation updates, or future enhancement requests.": "ملاحظات شكلية في واجهة المستخدم، أو تحديثات ترجمة غير حرجة، أو طلبات تحسين مستقبلية.",
            "48 Hours": "٤٨ ساعة",
            "Best Effort (Next Sprint)": "حسب الأولوية المتاحة (الدورة القادمة)",
            "3. The Issue Lifecycle Workflow": "٣. دورة حياة معالجة المشكلة",
            "Identification & Logging (Status: Received)": "تحديد المشكلة وتسجيلها (الحالة: مستلمة)",
            "Any project team member (e.g., Client Key Users) identifies an issue and logs it in the centralized Project Issue Tracker. Must include: Category (Technical, Functional, Data, Resource), Steps to Reproduce, and tentative Priority.": "يحدد أي عضو في فريق المشروع (مثل المستخدمين الرئيسيين لدى العميل) المشكلة ويسجلها في سجل المشكلات المركزي للمشروع، على أن يشمل البلاغ: الفئة (تقنية، وظيفية، بيانات، موارد)، وخطوات إعادة ظهور المشكلة، والأولوية المبدئية.",
            "Triage & Assignment (Status: Open)": "فرز المشكلة وإسنادها (الحالة: مفتوحة)",
            "The Project Management Team reviews the issue within the Response Target, validates the priority, and assigns an Issue Owner (e.g., Lead Functional Consultant, Client IT Lead).": "يراجع فريق إدارة المشروع المشكلة ضمن مدة الاستجابة المستهدفة، ويتحقق من أولويتها، ويعيّن مسؤولًا عن معالجتها (مثل الاستشاري الوظيفي الرئيسي أو مسؤول تقنية المعلومات لدى العميل).",
            "Analysis & Remediation (Status: In Progress)": "التحليل والمعالجة (الحالة: قيد التنفيذ)",
            "The Issue Owner implements a fix. If the fix requires modifying the overall scope or budget, the issue pauses here and formally triggers the": "ينفذ المسؤول عن المشكلة الحل المناسب. وإذا تطلّب الحل تعديل النطاق العام أو الميزانية، تتوقف المعالجة هنا ويُفعّل رسميًا",
            "Change Management Process": "إجراء إدارة التغيير",
            "Validation (Status: Waiting Approval)": "التحقق (الحالة: بانتظار الاعتماد)",
            "The originator or relevant Client Process Owner tests the resolution in the Staging/UAT environment to ensure it meets business requirements.": "يختبر مقدّم البلاغ أو مسؤول العمليات المعني لدى العميل الحل في بيئة الاختبار أو اختبار قبول المستخدم (UAT) للتحقق من تلبيته لمتطلبات العمل.",
            "Closure (Status: Resolved)": "الإغلاق (الحالة: تم الحل)",
            "Formal approval is recorded. For Critical issues, a brief Root Cause Analysis (RCA) is appended to the log to prevent recurrence.": "يُوثّق الاعتماد الرسمي للحل. وبالنسبة إلى المشكلات الحرجة، يُلحق بالسجل ملخص لتحليل السبب الجذري (RCA) لمنع تكرارها.",
            "4. Escalation Matrix": "٤. مصفوفة التصعيد",
            "If SLA targets are breached, the following automated escalation path applies:": "في حال تجاوز مستهدفات اتفاقية مستوى الخدمة، يُطبّق مسار التصعيد التلقائي التالي:",
            "1 Day Overdue:": "تأخير يوم واحد:",
            "Alert to designated Issue Owner and Project Managers.": "تنبيه إلى المسؤول المعيّن عن المشكلة ومديري المشروع.",
            "3 Days Overdue:": "تأخير ٣ أيام:",
            "Escalated to Joint PM Team & relevant Client Process Owners.": "تصعيد إلى فريق إدارة المشروع المشترك ومسؤولي العمليات المعنيين لدى العميل.",
            "5 Days Overdue:": "تأخير ٥ أيام:",
            "Escalated to Implementation Vendor Operational Leadership.": "تصعيد إلى القيادة التشغيلية لدى شريك التنفيذ.",
            "10+ Days Overdue:": "تأخير ١٠ أيام فأكثر:",
            "Escalated to the Steering Committee / Project Sponsors for executive intervention.": "تصعيد إلى اللجنة التوجيهية أو رعاة المشروع للتدخل التنفيذي.",
            "5. Roles & Responsibilities": "٥. الأدوار والمسؤوليات",
            "Originator (Key Users):": "مقدّم البلاغ (المستخدمون الرئيسيون):",
            "Clearly document the issue with evidence (screenshots, expected vs actual results).": "توثيق المشكلة بوضوح مع إرفاق الأدلة (لقطات الشاشة، والنتائج المتوقعة مقابل الفعلية).",
            "Project Managers:": "مديرو المشروع:",
            "Triage, assign, and monitor issue health. Run weekly issue review meetings.": "فرز المشكلات، وإسنادها، ومتابعة حالة معالجتها، وإدارة اجتماعات المراجعة الأسبوعية.",
            "Issue Owner:": "المسؤول عن المشكلة:",
            "Resolve within SLA, provide daily updates on High/Critical issues.": "المعالجة ضمن اتفاقية مستوى الخدمة، وتقديم تحديثات يومية بشأن المشكلات العالية والحرجة.",
            "Steering Committee:": "اللجنة التوجيهية:",
            "Unblock resources or make executive decisions for escalated issues.": "إزالة معوقات الموارد أو اتخاذ القرارات التنفيذية بشأن المشكلات المصعّدة.",
            "6. Real-World Implementation Scenarios": "٦. سيناريوهات واقعية من مشاريع التنفيذ",
            "Scenario A: Data Migration Mismatch": "السيناريو أ: عدم تطابق بيانات الترحيل",
            "Issue:": "المشكلة:",
            "During the data migration phase, opening balances provided by the Client Finance team do not map correctly to the new Chart of Accounts.": "أثناء مرحلة ترحيل البيانات، لا تتطابق الأرصدة الافتتاحية المقدمة من الفريق المالي لدى العميل بشكل صحيح مع دليل الحسابات الجديد.",
            "Action:": "الإجراء:",
            "Logged as": "سُجلت بأولوية",
            "High Priority": "عالية",
            "(Functional/Data). Assigned jointly to the Client Finance Lead and the Lead Consultant to resolve mapping logic within 3 days to prevent UAT delays.": "(وظيفية/بيانات)، وأُسندت بشكل مشترك إلى المسؤول المالي لدى العميل والاستشاري الرئيسي لمعالجة منطق المواءمة خلال ٣ أيام لتفادي تأخير اختبار قبول المستخدم (UAT).",
            "Scenario B: Key User Unavailable for UAT": "السيناريو ب: تعذر مشاركة المستخدم الرئيسي في اختبار قبول المستخدم (UAT)",
            "The primary Procurement Key User is on unexpected leave during the critical UAT week.": "تغيب المستخدم الرئيسي للمشتريات في إجازة طارئة خلال أسبوع اختبار قبول المستخدم (UAT) الحاسم.",
            "(Resource). Escalated immediately to the Client Project Sponsor to assign a proxy user to prevent schedule slippage.": "(موارد)، وصُعّدت فورًا إلى راعي المشروع لدى العميل لتعيين بديل ومنع تأخر الجدول الزمني."
        },
        risk: {
            "Risk Management Framework": "إطار إدارة المخاطر",
            "Proactive Identification and Mitigation | Standard Implementation Methodology": "التحديد الاستباقي والتخفيف | منهجية التنفيذ القياسية",
            "1. Philosophy & Objective": "١. المنهجية والهدف",
            "This framework enforces a": "يرسّخ هذا الإطار",
            "proactive, continuous monitoring approach": "نهجًا استباقيًا قائمًا على المتابعة المستمرة",
            ". A risk is an uncertain event that, if it occurs, has a positive or negative effect on project objectives. By actively managing the Risk Register throughout the entire project lifecycle, the Implementation Partner and the Client will minimize surprises and protect the budget, schedule, and quality.": ". فالمخاطرة حدث غير مؤكد قد يترك أثرًا إيجابيًا أو سلبيًا في أهداف المشروع عند وقوعه. ومن خلال الإدارة الفاعلة لسجل المخاطر طوال دورة حياة المشروع، يقلّص شريك التنفيذ والعميل المفاجآت ويحميان الميزانية والجدول الزمني وجودة التسليم.",
            "2. The Continuous Risk Lifecycle": "٢. دورة إدارة المخاطر المستمرة",
            "Identify": "التحديد",
            "Assess & Rank": "التقييم والترتيب",
            "Action Plan (Respond)": "خطة الاستجابة",
            "Monitor & Control": "المتابعة والضبط",
            "This cycle is repeated on a regular cadence (e.g., bi-weekly) during Project Status Meetings.": "تُكرر هذه الدورة بوتيرة منتظمة (مثل كل أسبوعين) خلال اجتماعات متابعة حالة المشروع.",
            "3. Risk Assessment Matrix (Probability × Impact)": "٣. مصفوفة تقييم المخاطر (الاحتمالية × الأثر)",
            "All identified risks are scored based on likelihood and potential impact on operations or timeline. Exposure = Probability × Impact.": "تُقيّم جميع المخاطر المحددة بناءً على احتمالية وقوعها وأثرها المحتمل على سير العمل أو الجدول الزمني. مستوى التعرض = الاحتمالية × الأثر.",
            "Probability": "الاحتمالية",
            "Impact on Project (Scope, Time, Cost)": "الأثر على المشروع (النطاق والوقت والتكلفة)",
            "Minor (1)": "محدود (١)",
            "Moderate (2)": "متوسط (٢)",
            "Severe (3)": "جسيم (٣)",
            "High (3)": "مرتفعة (٣)",
            "> 75% chance": "احتمال يتجاوز ٧٥٪",
            "Medium (2)": "متوسطة (٢)",
            "25% - 75% chance": "احتمال من ٢٥٪ إلى ٧٥٪",
            "Low (1)": "منخفضة (١)",
            "< 25% chance": "احتمال أقل من ٢٥٪",
            "4. Risk Response Strategies": "٤. استراتيجيات الاستجابة للمخاطر",
            "🛑 Avoid": "🛑 التجنب",
            "Change the project plan to eliminate the threat entirely.": "تعديل خطة المشروع لإزالة التهديد بالكامل.",
            "Ex: Removing a highly complex, non-critical legacy system integration from the initial deployment scope.": "مثال: استبعاد تكامل مع نظام قديم شديد التعقيد وغير حرج من نطاق الإطلاق الأولي.",
            "🛡️ Mitigate": "🛡️ التخفيف",
            "Reduce the probability or impact of the risk.": "تقليل احتمالية وقوع الخطر أو الحد من أثره.",
            "Ex: Conducting extra, targeted training sessions to mitigate the risk of low user adoption.": "مثال: تقديم جلسات تدريب إضافية وموجّهة للحد من مخاطر ضعف تبنّي المستخدمين للنظام.",
            "🔄 Transfer": "🔄 النقل",
            "Shift the impact and ownership to a third party.": "نقل الأثر والمسؤولية عن الخطر إلى طرف ثالث.",
            "Ex: Relying on the software publisher's cloud SLA for server uptime rather than managing hosting internally.": "مثال: الاعتماد على اتفاقية مستوى الخدمة السحابية لناشر النظام لضمان جاهزية الخوادم بدلًا من إدارة الاستضافة داخليًا.",
            "✅ Accept": "✅ القبول",
            "Acknowledge the risk but take no proactive action, establishing a": "الإقرار بوجود الخطر دون اتخاذ إجراء استباقي، مع وضع",
            "Fallback Plan": "خطة بديلة",
            "if it occurs. Used primarily for Low Exposure risks.": "عند وقوعه. ويُستخدم هذا الخيار أساسًا للمخاطر منخفضة التعرض.",
            "5. Real-World Implementation Risk Scenarios": "٥. أمثلة واقعية لمخاطر التنفيذ",
            "Risk Description": "وصف الخطر",
            "Exposure": "مستوى التعرض",
            "Mitigation Strategy (Owner)": "استراتيجية الاستجابة (المسؤول)",
            "Client Master Data is severely corrupted or incomplete": "تلف بيانات العميل الرئيسية بدرجة كبيرة أو عدم اكتمالها",
            "during the extraction phase prior to migration.": "خلال مرحلة الاستخراج وقبل بدء الترحيل.",
            "High (6)": "مرتفع (٦)",
            "Medium (4)": "متوسط (٤)",
            "Mitigate:": "التخفيف:",
            "Initiate data cleansing workshops immediately during the planning phase, weeks before migration formally starts. (Owner: Client Data Stewards)": "بدء ورش عمل تنظيف البيانات فورًا خلال مرحلة التخطيط، قبل أسابيع من بدء الترحيل رسميًا. (المسؤول: أمناء بيانات العميل)",
            "Resistance to Change:": "مقاومة التغيير:",
            "Staff refuse to move away from legacy Excel workflows and resist system adoption.": "رفض الموظفين التخلي عن إجراءات العمل القديمة المعتمدة على Excel ومقاومة استخدام النظام الجديد.",
            "Strong championing by department heads; early system demos to build buy-in and demonstrate efficiency gains. (Owner: Client Project Sponsor)": "دعم قوي من رؤساء الأقسام، وتقديم عروض توضيحية مبكرة للنظام لبناء القبول وإبراز مكاسب الكفاءة. (المسؤول: راعي المشروع لدى العميل)",
            "Scope Creep:": "توسّع النطاق:",
            "Constant requests for custom modules or deviations from the approved Blueprint document.": "تكرار طلبات الوحدات المخصصة أو الخروج عن وثيقة المخطط التمهيدي المعتمدة.",
            "Avoid:": "التجنب:",
            "Strictly enforce the Change Management process. Require Steering Committee budget sign-off for any non-standard features. (Owner: Project Manager)": "التطبيق الصارم لإجراءات إدارة التغيير، واشتراط موافقة اللجنة التوجيهية على الميزانية لأي ميزات غير قياسية. (المسؤول: مدير المشروع)"
        }
    };

    const pageTitles = {
        home: { en: "Project Governance Frameworks", ar: "أطر حوكمة المشاريع" },
        change: { en: "Change Management Framework | Implementation Methodology", ar: "إطار إدارة التغيير | منهجية التنفيذ" },
        issue: { en: "Issue Management Framework | Implementation Methodology", ar: "إطار إدارة المشكلات | منهجية التنفيذ" },
        risk: { en: "Risk Management Framework | Implementation Methodology", ar: "إطار إدارة المخاطر | منهجية التنفيذ" }
    };

    function normalize(value) {
        return value.replace(/\s+/g, " ").trim();
    }

    function applyLanguage(language) {
        const lang = language === "ar" ? "ar" : "en";
        const page = document.body.dataset.page;
        const dictionary = { ...common, ...(translations[page] || {}) };
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;

        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent) continue;
            if (parent.closest(".site-nav, script, style, select, option, textarea, input, [data-i18n-ignore], [data-en][data-ar]")) {
                continue;
            }
            if (node.__englishText === undefined) node.__englishText = node.nodeValue;
            const original = node.__englishText;
            const key = normalize(original);
            if (!key || !dictionary[key]) continue;
            const leading = original.match(/^\s*/)[0];
            const trailing = original.match(/\s*$/)[0];
            node.nodeValue = lang === "ar" ? `${leading}${dictionary[key]}${trailing}` : original;
        }

        document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
            if (el.dataset.tempState === "copied") {
                clearTimeout(Number(el.dataset.copyTimer || 0));
                delete el.dataset.tempState;
                el.classList.remove("is-copied");
            }
            el.textContent = el.dataset[lang];
            if (el.closest(".nav-links")) {
                el.lang = lang;
            }
        });

        document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]").forEach((el) => {
            el.placeholder = lang === "ar" ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
        });

        document.querySelectorAll("[data-en-aria][data-ar-aria]").forEach((el) => {
            el.setAttribute("aria-label", lang === "ar" ? el.dataset.arAria : el.dataset.enAria);
        });

        document.querySelectorAll("[data-en-alt][data-ar-alt]").forEach((el) => {
            el.setAttribute("alt", lang === "ar" ? el.dataset.arAlt : el.dataset.enAlt);
        });

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

        if (pageTitles[page] && pageTitles[page][lang]) {
            document.title = pageTitles[page][lang];
        }

        const siteNav = document.querySelector(".site-nav");
        if (siteNav) {
            siteNav.setAttribute("aria-label", lang === "ar" ? "التنقل الرئيسي" : "Main navigation");
        }

        const langSwitch = document.querySelector(".language-switch");
        if (langSwitch) {
            langSwitch.setAttribute("aria-label", lang === "ar" ? "اللغة" : "Language");
        }

        document.querySelectorAll(".language-switch button").forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.language === lang));
        });

        window.currentLanguage = lang;
        try {
            localStorage.setItem("scando-language", lang);
        } catch (error) {
            // Language selection still works for this page when storage is unavailable.
        }

        document.dispatchEvent(new CustomEvent("scando:languagechange", { detail: { language: lang } }));
    }

    async function copyTextWithFeedback(text, buttonEl, statusEl) {
        const lang = window.currentLanguage === "ar" ? "ar" : "en";
        let succeeded = false;

        if (navigator.clipboard && window.isSecureContext) {
            try {
                await navigator.clipboard.writeText(text);
                succeeded = true;
            } catch (err) {
                succeeded = false;
            }
        }

        if (!succeeded) {
            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.setAttribute("readonly", "");
            textArea.style.position = "fixed";
            textArea.style.opacity = "0";
            document.body.appendChild(textArea);
            textArea.select();
            try {
                succeeded = document.execCommand("copy");
            } catch (err) {
                succeeded = false;
            }
            document.body.removeChild(textArea);
        }

        if (succeeded) {
            if (buttonEl) {
                clearTimeout(Number(buttonEl.dataset.copyTimer || 0));
                buttonEl.dataset.tempState = "copied";
                buttonEl.classList.add("is-copied");
                buttonEl.textContent = lang === "ar" ? "تم النسخ!" : "Copied!";
                const timerId = window.setTimeout(() => {
                    const activeLang = window.currentLanguage === "ar" ? "ar" : "en";
                    delete buttonEl.dataset.tempState;
                    buttonEl.classList.remove("is-copied");
                    buttonEl.textContent = buttonEl.dataset[activeLang] || (activeLang === "ar" ? "نسخ النموذج" : "Copy Template");
                }, 2000);
                buttonEl.dataset.copyTimer = String(timerId);
            }
            if (statusEl) {
                statusEl.textContent = lang === "ar" ? "تم نسخ النموذج إلى الحافظة." : "Template copied to clipboard.";
                window.setTimeout(() => {
                    statusEl.textContent = "";
                }, 2500);
            }
        } else if (statusEl) {
            statusEl.textContent = lang === "ar" ? "تعذر النسخ تلقائيًا — يرجى نسخ النص يدويًا." : "Unable to copy automatically — please copy the text manually.";
        }
    }

    document.querySelectorAll(".language-switch button").forEach((button) => {
        button.addEventListener("click", () => applyLanguage(button.dataset.language));
    });

    let savedLanguage = "en";
    try {
        savedLanguage = localStorage.getItem("scando-language") || "en";
    } catch (error) {
        savedLanguage = "en";
    }

    window.applyLanguage = applyLanguage;
    window.copyTextWithFeedback = copyTextWithFeedback;
    applyLanguage(savedLanguage === "ar" ? "ar" : "en");
})();
