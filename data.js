/* =========================================================================
   SITE DATA — الملف الوحيد اللي بيتعدل لما الأرقام تتغير.
   كل رقم على الصفحة بييجي من هنا. مش محتاج تلمس أي حاجة تانية.
   _placeholder: true  =>  الصفحة بتطلع تاج صغير "أرقام مؤقتة".
   خليها false أول ما أرقام التشغيل النهائي تيجي.
   ========================================================================= */
window.SITE_DATA = {

  meta: {
    _placeholder: false,
    updated: "2026-12-20",
    note: "أرقام الموديلين مؤقتة لحد آخر تشغيل للنوتبوك بعد التعديلات."
  },

  headline: { rows: 641138, students: 476532, certified: 17687, certRate: 2.76 },

  /* صف واحد من الداتا: طالب واحد في تشغيل كورس واحد.
     kind: pre = معروف وقت التسجيل · post = بيحصل بعد ما الكورس يبدأ · meta = أعمدة إدارية */
  row: {
    columns: [
      { k:"index",            v:"41233",                    kind:"meta" },
      { k:"course_id",        v:"HarvardX/PH125.1x/2013_Jan", kind:"pre" },
      { k:"userid_DI",        v:"MHxPC130441633",           kind:"pre"  },
      { k:"final_cc_cname_DI",v:"United States",            kind:"pre"  },
      { k:"LoE_DI",           v:"Bachelor's Degree",        kind:"pre"  },
      { k:"YoB",              v:"1985",                     kind:"pre"  },
      { k:"gender",           v:"m",                        kind:"pre"  },
      { k:"start_time_DI",    v:"3/1/2013",                 kind:"pre"  },
      { k:"registered",       v:"1",                        kind:"pre"  },
      { k:"viewed",           v:"1",                        kind:"post" },
      { k:"explored",         v:"1",                        kind:"post" },
      { k:"certified",        v:"1",                        kind:"post" },
      { k:"grade",            v:"0.87",                     kind:"post" },
      { k:"last_event_DI",    v:"5/6/2013",                 kind:"post" },
      { k:"ndays_act",        v:"43",                       kind:"post" },
      { k:"nchapters",        v:"16",                       kind:"post" },
      { k:"nplay_video",      v:"418",                      kind:"post" },
      { k:"nevents",          v:"4513",                     kind:"post" },
      { k:"nforum_posts",     v:"2",                        kind:"post" },
      { k:"roles",            v:"",                         kind:"meta" },
      { k:"incomplete_flag",  v:"0",                        kind:"meta" },
      { k:"Random",           v:"0.732",                    kind:"meta" }
    ]
  },

  funnel: [
    { key:"registered", label:"سجّل",          label_en:"Registered", n:641138, cls:"b1" },
    { key:"viewed",     label:"شاف المحتوى",   label_en:"Viewed",     n:400262, cls:"b2" },
    { key:"explored",   label:"استكشف",        label_en:"Explored",   n:39686,  cls:"b3" },
    { key:"certified",  label:"خد شهادة",      label_en:"Certified",  n:17687,  cls:"b4" }
  ],

  /* وسيط (median) لكل مجموعة — اللي خد شهادة مقابل اللي لأ */
  medians: [
    { key:"ndays_act",   label:"أيام نشاط",     label_en:"Active days",     unit:"يوم",   unit_en:"days",   cert:43,   nocert:1  },
    { key:"nchapters",   label:"شباتر مفتوحة",  label_en:"Chapters opened", unit:"شابتر", unit_en:"chapters", cert:16,   nocert:1  },
    { key:"nevents",     label:"تفاعلات (events)", label_en:"Events",        unit:"حدث",   unit_en:"events", cert:4510, nocert:3  },
    { key:"nplay_video", label:"مرات تشغيل فيديو", label_en:"Video plays",   unit:"مرة",   unit_en:"plays",  cert:240,  nocert:0  }
  ],

  models: {
    placeholder: false,
    a: {
      name:"تسجيل بس (A)",
      name_en:"Registration only (A)",
      tag:"متاح وقت التسجيل",
      tag_en:"Known at registration",
      auc:0.7387,
      f1:"—",
      r2:"0.0286",
      feats:["course","country","LoE","gender","YoB"]
    },
    b: {
      name:"تسجيل + تفاعل (B)",
      name_en:"Registration + engagement (B)",
      tag:"بيشوف السلوك أثناء الكورس",
      tag_en:"Sees behaviour during the course",
      auc:0.9943,
      f1:"0.602",
      r2:"0.7604",
      feats:["A +","nevents","ndays_act","nplay_video","nchapters","nforum_posts"]
    }
  }

};
