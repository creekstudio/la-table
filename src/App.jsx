import { useState, useRef, useEffect } from "react";

// ─── localStorage ─────────────────────────────────────────────────────────────
const LS_KEY = "la-table-v2";
const loadState = () => { try { const r = localStorage.getItem(LS_KEY); return r ? JSON.parse(r) : null; } catch { return null; } };
const saveState = (s) => { try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch {} };
const initState = (key, fallback) => { const s = loadState(); return s?.[key] ?? fallback; };

// ─── Palette ──────────────────────────────────────────────────────────────────
const C = {
  bg:"#faf7f2", surface:"#f3ede3", card:"#ede5d8", border:"#d9cebb",
  accent:"#8a6428", accentLt:"#b8892f", accentBg:"#f0e4cc",
  text:"#2c2318", textMuted:"#7a6a52", textDim:"#b0a090",
  red:"#a83228", redBg:"#f9ece9", green:"#3a7a4a", greenBg:"#eaf3ec",
};

// ─── i18n ─────────────────────────────────────────────────────────────────────
const STRINGS = {
  en: {
    appTagline:"a chronicle of evenings well spent",
    tabs:["Evenings","Dishes","Vote","Requests","Beloved"],
    newEvening:"+ New Evening", noEvenings:"No evenings yet — add your first one.",
    noEveningsGuest:"No evenings recorded yet.", noDishes:"No dishes yet.",
    addDish:"Add dish", voteBtn:"Vote", editVotes:"Edit votes",
    noVotes:"No votes cast yet.", yourPicks:"YOUR PICKS",
    castVotes:"Cast Votes", votingAs:"Voting as", chooseUp3:"Choose up to 3 favourites.",
    submit:"Submit", cancel:"Cancel", post:"Post", save:"Save", create:"Create", add:"Add",
    begin:"Begin →", delete:"Delete", areYouSure:"Are you sure?",
    guestNotes:"GUEST NOTES", leaveNote:"Leave a note…",
    description:"DESCRIPTION", clickDesc:"Click to add a description…", noDesc:"No description.",
    votes:"VOTES", noneYet:"none yet",
    photos:"photos", photo:"photo", notes:"notes", note:"note",
    setThumb:"SET THUMBNAIL", dropPhotos:"📷 Drop photos or click to upload",
    dropHint:"Multiple supported · click thumbnail to set cover",
    title:"TITLE", date:"DATE", dishPlaceholder:"e.g. Truffle Risotto",
    eveningPlaceholder:"e.g. Spring Garden Dinner", dishesLabel:"DISHES",
    newEvening2:"New Evening", addDish2:"Add Dish",
    newGuest:"New Guest", guestName:"GUEST NAME", nameTaken:"Name already taken.",
    guestHint:"They can vote, leave notes, and submit requests.",
    guests:"Guests", switchId:"Switch identity or manage the guest list.",
    you:"YOU", host:"host", HOST:"HOST", switchBtn:"Switch", addGuest:"+ Add Guest",
    yourName:"YOUR NAME", namePlaceholder:"e.g. Marie",
    onboardHint:"You'll be the host — only you can manage evenings, dishes & guests.",
    allTimeBoard:"All-Time Leaderboard", byGuest:"By Guest",
    rankedByVotes:"Ranked by votes across all evenings",
    noRequests:"No requests yet.",
    requestsDesc:"Wish for a dish at the next gathering — already loved or brand new.",
    requestTitle:"DISH REQUEST", requestPlaceholder:"e.g. Bouillabaisse, or Mom's dumplings",
    requestNote:"NOTE (optional)", requestNotePlaceholder:"Why you'd love it…",
    submitRequest:"Submit Request", requestedBy:"requested by",
    markDone:"Mark done", markPending:"Reopen", done:"done", pending:"pending",
    newRequest:"+ New Request",
    deleteEvening:"Delete this evening and all its dishes?",
    deleteDish:"Delete this dish?", deleteUser:"Remove this guest?",
    dishRanking:"Dish Ranking",
    fabLabel:"Share feedback about the app", inboxLabel:"View feedback inbox",
    feedbackTitle:"App Feedback",
    feedbackSubtitle:"Share a thought, suggestion, or bug — we read everything.",
    feedbackCategory:"CATEGORY",
    feedbackCategories:["💡 Suggestion","🐛 Bug","❤️ Love it","🤔 Confused"],
    feedbackText:"YOUR FEEDBACK", feedbackPlaceholder:"What's on your mind?",
    feedbackSubmit:"Send Feedback", feedbackThanks:"Thank you! Your feedback was sent.",
    inboxTitle:"Feedback Inbox", inboxEmpty:"No feedback yet.",
    inboxMarkRead:"Mark read", inboxUnread:"unread",
    profilePicture:"Profile Picture", profileUploadBtn:"Upload Photo",
    profileChange:"Change", profileRemove:"Remove", profileHint:"JPG, PNG or GIF · shown in your chip, guest list & notes.",
    editProfile:"Edit photo",
  },
  zh: {
    appTagline:"美好夜晚的记录",
    tabs:["晚宴","菜品","投票","心愿","最爱"],
    newEvening:"+ 新晚宴", noEvenings:"还没有晚宴 — 添加第一个吧。",
    noEveningsGuest:"暂无晚宴记录。", noDishes:"暂无菜品。",
    addDish:"添加菜品", voteBtn:"投票", editVotes:"修改投票",
    noVotes:"暂无投票。", yourPicks:"您的选择",
    castVotes:"投票", votingAs:"当前用户", chooseUp3:"最多选择3道最爱菜品。",
    submit:"提交", cancel:"取消", post:"发布", save:"保存", create:"创建", add:"添加",
    begin:"开始 →", delete:"删除", areYouSure:"确定要删除吗？",
    guestNotes:"宾客留言", leaveNote:"留下对这道菜的感想…",
    description:"菜品描述", clickDesc:"点击添加描述…", noDesc:"暂无描述。",
    votes:"票数", noneYet:"暂无",
    photos:"张照片", photo:"张照片", notes:"条留言", note:"条留言",
    setThumb:"选择封面图", dropPhotos:"📷 拖入照片或点击上传",
    dropHint:"支持多张 · 点击缩略图设为封面",
    title:"标题", date:"日期", dishPlaceholder:"例：黑松露意大利烩饭",
    eveningPlaceholder:"例：春日花园晚宴", dishesLabel:"菜品",
    newEvening2:"新建晚宴", addDish2:"添加菜品",
    newGuest:"新宾客", guestName:"宾客姓名", nameTaken:"该名称已被使用。",
    guestHint:"可以投票、留言和提交心愿。",
    guests:"宾客", switchId:"切换身份或管理宾客名单。",
    you:"您", host:"主人", HOST:"主人", switchBtn:"切换", addGuest:"+ 添加宾客",
    yourName:"您的姓名", namePlaceholder:"例：小明",
    onboardHint:"您将成为主人 — 仅您可管理晚宴、菜品和宾客。",
    allTimeBoard:"总榜", byGuest:"按宾客",
    rankedByVotes:"按所有晚宴的投票排名",
    noRequests:"暂无心愿。",
    requestsDesc:"许愿下次聚会想吃的菜 — 老菜或新菜皆可。",
    requestTitle:"菜品心愿", requestPlaceholder:"例：马赛鱼汤，或妈妈的饺子",
    requestNote:"备注（选填）", requestNotePlaceholder:"为什么想吃…",
    submitRequest:"提交心愿", requestedBy:"由",
    markDone:"标为已完成", markPending:"重新开放", done:"已完成", pending:"待实现",
    newRequest:"+ 新心愿",
    deleteEvening:"删除此晚宴及所有菜品？",
    deleteDish:"删除此菜品？", deleteUser:"移除此宾客？",
    dishRanking:"菜品排行",
    fabLabel:"分享对应用的反馈", inboxLabel:"查看反馈收件箱",
    feedbackTitle:"应用反馈",
    feedbackSubtitle:"分享您的想法、建议或问题 — 我们会认真阅读。",
    feedbackCategory:"类别",
    feedbackCategories:["💡 建议","🐛 问题","❤️ 喜欢","🤔 困惑"],
    feedbackText:"您的反馈", feedbackPlaceholder:"请告诉我们您的想法…",
    feedbackSubmit:"发送反馈", feedbackThanks:"谢谢！您的反馈已发送。",
    inboxTitle:"反馈收件箱", inboxEmpty:"暂无反馈。",
    inboxMarkRead:"标为已读", inboxUnread:"未读",
    profilePicture:"头像", profileUploadBtn:"上传照片",
    profileChange:"更换", profileRemove:"删除", profileHint:"JPG、PNG 或 GIF · 显示在头像、宾客列表和留言中。",
    editProfile:"编辑头像",
  },
};

// ─── Utilities ────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);
const shortDate = (d, lang) => new Date(d + "T12:00:00").toLocaleDateString(
  lang === "zh" ? "zh-CN" : "en-US",
  { month:"short", day:"numeric", year:"numeric" }
);
const AVATAR_COLORS = ["#8a6428","#286a8a","#8a2860","#286a46","#6a4228","#50288a","#8a7828","#285a8a"];
const avatarBg = n => AVATAR_COLORS[(n||"?").charCodeAt(0) % AVATAR_COLORS.length];
const medals = ["🥇","🥈","🥉"];

// ─── Avatar component ─────────────────────────────────────────────────────────
// Shows uploaded photo if available, else coloured initial
function Avatar({ name = "", src = null, size = 28, ring = false }) {
  const bg = avatarBg(name);
  const style = {
    width: size, height: size, borderRadius: "50%", flexShrink: 0, overflow: "hidden",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontFamily: "'DM Mono', monospace", fontWeight: 600,
    fontSize: size * 0.38 + "px",
    background: src ? "transparent" : bg + "28",
    color: bg,
    border: ring ? `2px solid ${bg}` : "none",
    boxSizing: "border-box",
  };
  return src
    ? <div style={style}><img src={src} alt={name} style={{ width:"100%", height:"100%", objectFit:"cover", borderRadius:"50%" }} /></div>
    : <div style={style}>{(name[0] || "?").toUpperCase()}</div>;
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const makeCSS = () => `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Mono:wght@300;400&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  body{background:${C.bg};color:${C.text};font-family:'Cormorant Garamond',serif;min-height:100vh;}
  ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:${C.surface}}::-webkit-scrollbar-thumb{background:${C.border};border-radius:2px}

  .app{max-width:980px;margin:0 auto;padding:32px 20px 100px;}
  .top-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px;}
  .lang-toggle{display:flex;gap:2px;background:${C.surface};border:1px solid ${C.border};border-radius:20px;padding:3px;}
  .lang-btn{background:none;border:none;cursor:pointer;font-family:'DM Mono',monospace;font-size:.68rem;letter-spacing:.06em;padding:4px 10px;border-radius:16px;color:${C.textMuted};transition:all .18s;}
  .lang-btn.active{background:${C.accent};color:#fff;}
  .user-chip{display:inline-flex;align-items:center;gap:9px;background:${C.surface};border:1px solid ${C.border};border-radius:24px;padding:5px 14px 5px 6px;cursor:pointer;transition:border-color .2s;box-shadow:0 1px 3px rgba(0,0,0,.06);}
  .user-chip:hover{border-color:${C.accentLt};}
  .chip-name{font-family:'DM Mono',monospace;font-size:.72rem;color:${C.text};}
  .chip-role{font-family:'DM Mono',monospace;font-size:.6rem;color:${C.accentLt};}

  .header{text-align:center;margin-bottom:40px;}
  .header h1{font-size:clamp(2rem,5vw,3.4rem);font-weight:400;letter-spacing:.08em;color:${C.accent};}
  .header p{font-size:.9rem;color:${C.textMuted};font-family:'DM Mono',monospace;font-weight:300;margin-top:6px;letter-spacing:.14em;}
  .divider{width:50px;height:1px;background:${C.border};margin:12px auto;}

  .tabs{display:flex;gap:2px;background:${C.surface};border-radius:10px;padding:3px;margin-bottom:32px;border:1px solid ${C.border};overflow-x:auto;}
  .tab{flex:1;padding:8px 6px;text-align:center;border-radius:7px;cursor:pointer;color:${C.textMuted};transition:all .2s;border:none;background:none;font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.08em;white-space:nowrap;min-width:58px;}
  .tab:hover{color:${C.text};}
  .tab.active{background:#fff;color:${C.accent};box-shadow:0 1px 4px rgba(0,0,0,.1);}

  .btn{border:none;cursor:pointer;font-family:'DM Mono',monospace;letter-spacing:.07em;border-radius:7px;transition:all .2s;line-height:1;}
  .btn-primary{background:${C.accent};color:#fff;padding:9px 19px;font-size:.75rem;box-shadow:0 1px 4px rgba(138,100,40,.22);}
  .btn-primary:hover{background:${C.accentLt};}
  .btn-primary:disabled{opacity:.33;cursor:not-allowed;}
  .btn-ghost{background:#fff;color:${C.textMuted};padding:7px 13px;font-size:.72rem;border:1px solid ${C.border};}
  .btn-ghost:hover{border-color:${C.accentLt};color:${C.text};}
  .btn-icon{background:none;border:none;cursor:pointer;padding:4px 5px;color:${C.textDim};font-size:.92rem;border-radius:4px;transition:color .15s,background .15s;}
  .btn-icon:hover{color:${C.red};background:${C.redBg};}
  .btn-danger-sm{background:transparent;color:${C.red};padding:5px 10px;font-size:.7rem;border:1px solid ${C.red}55;border-radius:6px;cursor:pointer;font-family:'DM Mono',monospace;transition:all .2s;}
  .btn-danger-sm:hover{background:${C.redBg};}
  .btn-done{background:${C.greenBg};color:${C.green};padding:5px 11px;font-size:.68rem;border:1px solid ${C.green}44;border-radius:6px;cursor:pointer;font-family:'DM Mono',monospace;transition:all .2s;}
  .btn-done:hover{background:#d4eeda;}

  .event-card{background:#fff;border:1px solid ${C.border};border-radius:12px;margin-bottom:18px;overflow:hidden;box-shadow:0 1px 6px rgba(0,0,0,.05);}
  .event-header{padding:16px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid ${C.border};}
  .event-left{cursor:pointer;flex:1;min-width:0;}
  .event-left:hover .event-title{color:${C.accent};}
  .event-date-lbl{font-family:'DM Mono',monospace;font-size:.65rem;color:${C.accentLt};letter-spacing:.13em;margin-bottom:2px;}
  .event-title{font-size:1.38rem;font-weight:600;transition:color .2s;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .event-meta{font-family:'DM Mono',monospace;font-size:.64rem;color:${C.textDim};margin-top:2px;}
  .event-actions{display:flex;align-items:center;gap:6px;flex-shrink:0;margin-left:10px;}
  .chevron{font-size:1rem;color:${C.textDim};transition:transform .3s;display:inline-block;cursor:pointer;}
  .chevron.open{transform:rotate(180deg);}

  .dishes-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(228px,1fr));gap:12px;padding:16px 20px;}
  .dish-card{background:${C.surface};border:1px solid ${C.border};border-radius:10px;overflow:hidden;transition:border-color .2s,transform .2s,box-shadow .2s;cursor:pointer;position:relative;}
  .dish-card:hover{border-color:${C.accentLt};transform:translateY(-2px);box-shadow:0 4px 14px rgba(138,100,40,.12);}
  .dish-del{position:absolute;top:6px;left:6px;z-index:2;background:rgba(255,255,255,.88);border:none;border-radius:4px;width:22px;height:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.68rem;color:${C.red};opacity:0;transition:opacity .18s;}
  .dish-card:hover .dish-del{opacity:1;}
  .dish-thumb{height:144px;background:${C.card};display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;}
  .dish-thumb img{width:100%;height:100%;object-fit:cover;}
  .dish-placeholder{font-size:2rem;opacity:.2;}
  .vote-badge{position:absolute;top:6px;right:6px;background:${C.accent};color:#fff;font-family:'DM Mono',monospace;font-size:.58rem;padding:3px 8px;border-radius:20px;}
  .dish-body{padding:10px 12px 12px;}
  .dish-name{font-size:1.05rem;font-weight:600;margin-bottom:3px;}
  .dish-desc{font-size:.81rem;color:${C.textMuted};font-style:italic;line-height:1.4;margin-bottom:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
  .dish-footer{display:flex;justify-content:space-between;font-family:'DM Mono',monospace;font-size:.63rem;color:${C.textDim};}
  .add-dish-tile{background:transparent;border:1.5px dashed ${C.border};border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:170px;cursor:pointer;transition:border-color .2s,background .2s;color:${C.textDim};font-family:'DM Mono',monospace;font-size:.7rem;letter-spacing:.08em;gap:6px;}
  .add-dish-tile:hover{border-color:${C.accentLt};background:${C.accentBg};color:${C.accent};}
  .add-dish-icon{font-size:1.4rem;opacity:.4;}

  .rank-list{display:flex;flex-direction:column;gap:10px;}
  .rank-item{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid ${C.border};border-radius:10px;padding:12px 16px;box-shadow:0 1px 4px rgba(0,0,0,.04);cursor:pointer;transition:box-shadow .2s,border-color .2s;}
  .rank-item:hover{border-color:${C.accentLt};box-shadow:0 3px 10px rgba(138,100,40,.1);}
  .rank-num{font-family:'DM Mono',monospace;font-size:.8rem;color:${C.textDim};width:24px;text-align:center;flex-shrink:0;}
  .rank-thumb{width:52px;height:52px;border-radius:7px;object-fit:cover;flex-shrink:0;}
  .rank-thumb-ph{width:52px;height:52px;border-radius:7px;background:${C.card};display:flex;align-items:center;justify-content:center;font-size:1.4rem;flex-shrink:0;}
  .rank-info{flex:1;min-width:0;}
  .rank-name{font-size:1.08rem;font-weight:600;}
  .rank-sub{font-size:.78rem;color:${C.textMuted};font-style:italic;}
  .rank-votes{display:flex;align-items:center;gap:8px;flex-shrink:0;}
  .rank-bar-wrap{width:70px;height:5px;background:${C.border};border-radius:3px;overflow:hidden;}
  .rank-bar-fill{height:100%;background:${C.accent};border-radius:3px;}

  .req-card{background:#fff;border:1px solid ${C.border};border-radius:10px;padding:14px 16px;margin-bottom:10px;box-shadow:0 1px 4px rgba(0,0,0,.04);display:flex;gap:12px;align-items:flex-start;}
  .req-card.done-card{opacity:.6;}
  .req-body{flex:1;min-width:0;}
  .req-dish{font-size:1.05rem;font-weight:600;margin-bottom:2px;}
  .req-note{font-size:.85rem;color:${C.textMuted};font-style:italic;margin-bottom:5px;}
  .req-meta{font-family:'DM Mono',monospace;font-size:.63rem;color:${C.textDim};}
  .req-status{display:inline-flex;align-items:center;gap:4px;font-family:'DM Mono',monospace;font-size:.62rem;border-radius:12px;padding:2px 8px;}
  .req-status.done{background:${C.greenBg};color:${C.green};}
  .req-status.pending{background:${C.accentBg};color:${C.accentLt};}
  .req-actions{display:flex;flex-direction:column;gap:5px;flex-shrink:0;}

  .modal-overlay{position:fixed;inset:0;background:rgba(44,35,24,.45);backdrop-filter:blur(4px);z-index:100;display:flex;align-items:center;justify-content:center;padding:18px;}
  .modal{background:#fff;border:1px solid ${C.border};border-radius:16px;width:100%;max-width:600px;max-height:90vh;overflow-y:auto;box-shadow:0 8px 40px rgba(0,0,0,.14);}
  .modal-hd{padding:22px 22px 0;display:flex;justify-content:space-between;align-items:flex-start;}
  .modal-sub{font-family:'DM Mono',monospace;font-size:.64rem;color:${C.accentLt};letter-spacing:.12em;margin-bottom:3px;}
  .modal-title{font-size:1.6rem;font-weight:600;color:${C.accent};}
  .modal-x{background:none;border:none;color:${C.textMuted};font-size:1.3rem;cursor:pointer;padding:3px;line-height:1;}
  .modal-x:hover{color:${C.text};}
  .modal-bd{padding:18px 22px 22px;}

  .field{margin-bottom:14px;}
  label{display:block;font-family:'DM Mono',monospace;font-size:.67rem;color:${C.textMuted};letter-spacing:.1em;margin-bottom:5px;}
  input[type=text],input[type=date],textarea{background:${C.surface};border:1px solid ${C.border};border-radius:8px;padding:9px 12px;color:${C.text};font-family:'Cormorant Garamond',serif;font-size:1rem;outline:none;width:100%;transition:border-color .2s;}
  input[type=text]:focus,input[type=date]:focus,textarea:focus{border-color:${C.accentLt};background:#fff;}
  input[type=text]::placeholder,textarea::placeholder{color:${C.textDim};}
  input[type=date]{color-scheme:light;}

  .mosaic{display:grid;gap:5px;margin-bottom:14px;border-radius:8px;overflow:hidden;}
  .mosaic.n1{grid-template-columns:1fr;} .mosaic.n1 img{max-height:280px;}
  .mosaic.n2{grid-template-columns:1fr 1fr;} .mosaic.n2 img{height:188px;}
  .mosaic.n3{grid-template-columns:2fr 1fr;grid-template-rows:auto auto;} .mosaic.n3 img{height:135px;} .mosaic.n3 img:first-child{grid-row:1/3;height:100%;}
  .mosaic.n4{grid-template-columns:1fr 1fr;} .mosaic.n4 img{height:185px;}
  .mosaic img{width:100%;object-fit:cover;}
  .thumbs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;}
  .thumb-wrap{position:relative;}
  .thumb-wrap img{width:60px;height:60px;object-fit:cover;border-radius:6px;border:2px solid transparent;cursor:pointer;transition:border-color .15s;display:block;}
  .thumb-wrap img.sel{border-color:${C.accent};}
  .thumb-rm{position:absolute;top:-5px;right:-5px;background:${C.red};border:none;border-radius:50%;width:16px;height:16px;font-size:.56rem;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;}
  .upload-z{border:1.5px dashed ${C.border};border-radius:8px;padding:20px;text-align:center;cursor:pointer;transition:border-color .2s,background .2s;margin-bottom:12px;}
  .upload-z:hover{border-color:${C.accentLt};background:${C.accentBg};}
  .upload-z p{color:${C.textMuted};font-size:.87rem;}
  .upload-z small{color:${C.textDim};font-family:'DM Mono',monospace;font-size:.64rem;display:block;margin-top:3px;}

  .fb-item{background:${C.surface};border-radius:8px;padding:10px 12px;margin-bottom:6px;border:1px solid ${C.border};display:flex;gap:9px;align-items:flex-start;}
  .fb-item-body p{font-style:italic;color:${C.textMuted};font-size:.9rem;line-height:1.45;}
  .fb-item-body small{font-family:'DM Mono',monospace;font-size:.62rem;color:${C.textDim};margin-top:3px;display:block;}
  .fb-row{display:flex;gap:7px;}
  .fb-input{flex:1;background:${C.surface};border:1px solid ${C.border};border-radius:8px;padding:8px 11px;color:${C.text};font-family:'Cormorant Garamond',serif;font-size:.94rem;font-style:italic;outline:none;transition:border-color .2s;resize:none;}
  .fb-input:focus{border-color:${C.accentLt};background:#fff;}
  .fb-input::placeholder{color:${C.textDim};}

  .vote-item{display:flex;align-items:center;gap:11px;padding:9px 11px;border-radius:9px;margin-bottom:6px;border:1px solid ${C.border};cursor:pointer;transition:all .18s;background:${C.surface};}
  .vote-item:hover{background:${C.accentBg};border-color:${C.accentLt};}
  .vote-item.picked{background:${C.accentBg};border-color:${C.accent};}
  .vrank{width:22px;height:22px;border-radius:50%;border:2px solid ${C.border};display:flex;align-items:center;justify-content:center;font-family:'DM Mono',monospace;font-size:.66rem;color:${C.textDim};flex-shrink:0;transition:all .18s;}
  .vote-item.picked .vrank{border-color:${C.accent};background:${C.accent};color:#fff;}
  .vthumb{width:40px;height:40px;border-radius:6px;object-fit:cover;flex-shrink:0;}
  .vthumb-ph{width:40px;height:40px;border-radius:6px;background:${C.card};display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0;}

  .user-list{display:flex;flex-direction:column;gap:6px;}
  .user-row{display:flex;align-items:center;gap:10px;background:${C.surface};border-radius:8px;padding:9px 12px;border:1px solid ${C.border};}
  .user-row.me{border-color:${C.accentLt};background:${C.accentBg};}
  .uname{font-size:.96rem;font-weight:600;}
  .urole{font-family:'DM Mono',monospace;font-size:.6rem;color:${C.accentLt};}

  /* Profile photo upload */
  .profile-photo-wrap{display:flex;flex-direction:column;align-items:center;gap:14px;padding:8px 0 4px;}
  .profile-photo-circle{width:110px;height:110px;border-radius:50%;overflow:hidden;border:3px solid ${C.border};display:flex;align-items:center;justify-content:center;background:${C.surface};position:relative;cursor:pointer;transition:border-color .2s;}
  .profile-photo-circle:hover{border-color:${C.accentLt};}
  .profile-photo-circle img{width:100%;height:100%;object-fit:cover;}
  .profile-photo-overlay{position:absolute;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;border-radius:50%;opacity:0;transition:opacity .2s;font-size:1.4rem;}
  .profile-photo-circle:hover .profile-photo-overlay{opacity:1;}
  .profile-hint{font-family:'DM Mono',monospace;font-size:.64rem;color:${C.textDim};text-align:center;max-width:260px;line-height:1.5;}
  .profile-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;}

  .pop-table{width:100%;border-collapse:collapse;}
  .pop-table th{font-family:'DM Mono',monospace;font-size:.64rem;color:${C.textDim};letter-spacing:.12em;text-align:left;padding:6px 8px;border-bottom:1px solid ${C.border};}
  .pop-table td{padding:9px 8px;border-bottom:1px solid ${C.border}22;vertical-align:middle;font-size:.93rem;}
  .pop-table tr:hover td{background:${C.surface};}
  .bar-wrap{flex:1;height:5px;background:${C.border};border-radius:3px;overflow:hidden;}
  .bar-fill{height:100%;background:${C.accent};border-radius:3px;}

  .empty{text-align:center;padding:36px 18px;color:${C.textMuted};}
  .empty .ico{font-size:2.1rem;margin-bottom:8px;opacity:.3;}
  .empty p{font-size:.98rem;font-style:italic;}

  .confirm-ov{position:fixed;inset:0;background:rgba(44,35,24,.4);z-index:200;display:flex;align-items:center;justify-content:center;padding:18px;}
  .confirm-box{background:#fff;border:1px solid ${C.red}44;border-radius:12px;padding:24px;max-width:320px;width:100%;text-align:center;box-shadow:0 4px 20px rgba(0,0,0,.1);}
  .confirm-box h3{font-size:1.2rem;margin-bottom:8px;}
  .confirm-box p{color:${C.textMuted};font-size:.88rem;font-style:italic;margin-bottom:18px;}
  .confirm-acts{display:flex;gap:9px;justify-content:center;}

  .onboard-ov{position:fixed;inset:0;background:${C.bg};z-index:300;display:flex;align-items:center;justify-content:center;padding:20px;}
  .onboard-box{max-width:390px;width:100%;text-align:center;}
  .onboard-box h1{font-size:2.9rem;font-weight:400;color:${C.accent};letter-spacing:.08em;margin-bottom:6px;}
  .onboard-box .sub{color:${C.textMuted};font-family:'DM Mono',monospace;font-size:.76rem;letter-spacing:.13em;margin-bottom:30px;}
  .onboard-field{text-align:left;margin-bottom:18px;}
  .onboard-hint{font-family:'DM Mono',monospace;font-size:.63rem;color:${C.textDim};margin-top:5px;}

  .row-between{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;}
  .sec-title{font-size:1.15rem;font-weight:600;color:${C.accent};letter-spacing:.05em;}
  .dish-form-item{display:flex;justify-content:space-between;align-items:center;background:${C.surface};border:1px solid ${C.border};border-radius:7px;padding:7px 11px;margin-bottom:4px;font-size:.91rem;}
  .new-dish-row{display:grid;grid-template-columns:1fr auto;gap:7px;align-items:end;}

  .fab-feedback{position:fixed;bottom:24px;right:24px;width:48px;height:48px;border-radius:50%;background:${C.accent};color:#fff;border:none;font-size:1.2rem;cursor:pointer;box-shadow:0 3px 14px rgba(138,100,40,.35);transition:transform .18s,box-shadow .18s;z-index:50;display:flex;align-items:center;justify-content:center;}
  .fab-feedback:hover{transform:scale(1.08);box-shadow:0 5px 20px rgba(138,100,40,.45);}
  .fab-inbox{position:fixed;bottom:82px;right:24px;width:44px;height:44px;border-radius:50%;background:#fff;color:${C.accent};border:1.5px solid ${C.border};font-size:1.1rem;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.1);transition:transform .18s;z-index:50;display:flex;align-items:center;justify-content:center;}
  .fab-inbox:hover{transform:scale(1.08);}
  .fab-badge{position:absolute;top:-3px;right:-3px;background:${C.red};color:#fff;font-family:'DM Mono',monospace;font-size:.55rem;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff;}

  .cat-pills{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:4px;}
  .cat-pill{border:1.5px solid ${C.border};border-radius:20px;padding:5px 13px;font-family:'DM Mono',monospace;font-size:.7rem;cursor:pointer;background:#fff;color:${C.textMuted};transition:all .15s;}
  .cat-pill:hover{border-color:${C.accentLt};color:${C.accent};}
  .cat-pill.active{border-color:${C.accent};background:${C.accentBg};color:${C.accent};}

  .inbox-item{background:${C.surface};border:1px solid ${C.border};border-radius:9px;padding:12px 14px;margin-bottom:8px;}
  .inbox-item.unread{background:${C.accentBg};border-color:${C.accentLt};}
  .inbox-meta{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;}
  .inbox-cat{font-family:'DM Mono',monospace;font-size:.66rem;color:${C.accentLt};letter-spacing:.06em;}
  .inbox-author{font-family:'DM Mono',monospace;font-size:.63rem;color:${C.textDim};}
  .inbox-text{font-size:.97rem;color:${C.text};line-height:1.45;font-style:italic;margin-bottom:6px;}
  .inbox-actions{display:flex;gap:7px;justify-content:flex-end;}
`;

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang]               = useState(() => initState("lang", "en"));
  const [users, setUsers]             = useState(() => initState("users", []));
  const [currentUserId, setCUID]      = useState(() => initState("currentUserId", null));
  const [onboarded, setOnboarded]     = useState(() => initState("onboarded", false));
  const [events, setEvents]           = useState(() => initState("events", []));
  const [openEvents, setOpenEvents]   = useState(() => initState("openEvents", {}));
  const [votesMap, setVotesMap]       = useState(() => initState("votesMap", {}));
  const [requests, setRequests]       = useState(() => initState("requests", []));
  const [appFeedbacks, setAppFeedbacks] = useState(() => initState("appFeedbacks", []));

  useEffect(() => {
    saveState({ lang, users, currentUserId, onboarded, events, openEvents, votesMap, requests, appFeedbacks });
  }, [lang, users, currentUserId, onboarded, events, openEvents, votesMap, requests, appFeedbacks]);

  const t = STRINGS[lang];
  const [tab, setTab]                       = useState("events");
  const [selectedDish, setSelectedDish]     = useState(null);
  const [showNewEvent, setShowNewEvent]     = useState(false);
  const [showNewDish, setShowNewDish]       = useState(null);
  const [showVoteModal, setShowVoteModal]   = useState(null);
  const [showUserPanel, setShowUserPanel]   = useState(false);
  const [showNewUser, setShowNewUser]       = useState(false);
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [showFeedback, setShowFeedback]     = useState(false);
  const [showInbox, setShowInbox]           = useState(false);
  const [showProfile, setShowProfile]       = useState(false);
  const [confirm, setConfirm]               = useState(null);

  const currentUser = users.find(u => u.id === currentUserId);
  const isHost = currentUser?.isHost ?? false;
  const unreadCount = appFeedbacks.filter(f => !f.read).length;

  // helper: get avatar src for any user by name
  const avatarOf = name => users.find(u => u.name === name)?.avatar || null;

  if (!onboarded) return (
    <><style>{makeCSS()}</style>
      <OnboardScreen t={t} lang={lang} setLang={setLang} onComplete={name => {
        const host = { id: uid(), name, isHost: true, avatar: null };
        setUsers([host]); setCUID(host.id); setOnboarded(true);
      }} /></>
  );

  // ── Mutations ───────────────────────────────────────────────────────────────
  const updDish = (eId, dId, fn) =>
    setEvents(p => p.map(e => e.id !== eId ? e : { ...e, dishes: e.dishes.map(d => d.id !== dId ? d : fn(d)) }));

  const addEvent = (title, date, names) => {
    const ev = { id: uid(), date, title, dishes: names.map(n => ({ id: uid(), name: n, description: "", images: [], thumbnail: null, votes: 0, feedback: [] })) };
    setEvents(p => [ev, ...p]); setOpenEvents(p => ({ ...p, [ev.id]: true })); setShowNewEvent(false);
  };
  const deleteEvent = id => setEvents(p => p.filter(e => e.id !== id));
  const addDish = (eId, name) => { setEvents(p => p.map(e => e.id !== eId ? e : { ...e, dishes: [...e.dishes, { id: uid(), name, description: "", images: [], thumbnail: null, votes: 0, feedback: [] }] })); setShowNewDish(null); };
  const deleteDish = (eId, dId) => setEvents(p => p.map(e => e.id !== eId ? e : { ...e, dishes: e.dishes.filter(d => d.id !== dId) }));
  const addImages = (eId, dId, files) => Promise.all(Array.from(files).map(f => new Promise(res => { const r = new FileReader(); r.onload = e => res(e.target.result); r.readAsDataURL(f); }))).then(imgs => updDish(eId, dId, d => ({ ...d, images: [...d.images, ...imgs], thumbnail: d.thumbnail ?? 0 })));
  const removeImg = (eId, dId, idx) => updDish(eId, dId, d => { const images = d.images.filter((_, i) => i !== idx); return { ...d, images, thumbnail: images.length ? 0 : null }; });
  const setThumb = (eId, dId, idx) => updDish(eId, dId, d => ({ ...d, thumbnail: idx }));
  const addFeedback = (eId, dId, text) => { if (!text.trim()) return; updDish(eId, dId, d => ({ ...d, feedback: [...d.feedback, { id: uid(), text, authorName: currentUser.name, ts: new Date().toISOString() }] })); };
  const addUser = name => { setUsers(p => [...p, { id: uid(), name, isHost: false, avatar: null }]); setShowNewUser(false); };
  const removeUser = id => { if (id !== currentUserId) setUsers(p => p.filter(u => u.id !== id)); };
  const saveAvatar = dataUrl => { setUsers(p => p.map(u => u.id !== currentUserId ? u : { ...u, avatar: dataUrl })); setShowProfile(false); };

  const castVotes = (eId, picks) => {
    const nv = { ...votesMap, [eId]: { ...(votesMap[eId] || {}), [currentUserId]: picks } };
    setVotesMap(nv);
    setEvents(p => p.map(e => {
      if (e.id !== eId) return e;
      const tally = {};
      Object.values(nv[eId] || {}).forEach(ps => ps.forEach(id => { tally[id] = (tally[id] || 0) + 1; }));
      return { ...e, dishes: e.dishes.map(d => ({ ...d, votes: tally[d.id] || 0 })) };
    }));
    setShowVoteModal(null);
  };

  const addRequest = (dish, note) => { setRequests(p => [...p, { id: uid(), dish, note, authorName: currentUser.name, done: false, ts: new Date().toISOString() }]); setShowNewRequest(false); };
  const toggleRequest = id => setRequests(p => p.map(r => r.id !== id ? r : { ...r, done: !r.done }));
  const deleteRequest = id => setRequests(p => p.filter(r => r.id !== id));
  const addAppFeedback = (category, text) => { setAppFeedbacks(p => [...p, { id: uid(), category, text, authorName: currentUser.name, ts: new Date().toISOString(), read: false }]); setShowFeedback(false); };
  const markRead = id => setAppFeedbacks(p => p.map(f => f.id !== id ? f : { ...f, read: true }));
  const deleteAppFeedback = id => setAppFeedbacks(p => p.filter(f => f.id !== id));

  const allDishesRanked = events.flatMap(e => e.dishes.map(d => ({ ...d, eventTitle: e.title, eventId: e.id }))).sort((a, b) => b.votes - a.votes);
  const maxVotes = Math.max(...allDishesRanked.map(d => d.votes), 1);
  const thumbSrc = d => d.images.length ? d.images[d.thumbnail ?? 0] : null;
  const askConfirm = (msg, fn) => setConfirm({ msg, fn });

  const TABS = [
    { k:"events", l:t.tabs[0] }, { k:"dishes", l:t.tabs[1] },
    { k:"vote",   l:t.tabs[2] }, { k:"requests", l:t.tabs[3] }, { k:"beloved", l:t.tabs[4] },
  ];

  return (
    <><style>{makeCSS()}</style>
    <div className="app">
      {/* Top bar */}
      <div className="top-bar">
        <div className="lang-toggle">
          <button className={`lang-btn${lang==="en"?" active":""}`} onClick={() => setLang("en")}>EN</button>
          <button className={`lang-btn${lang==="zh"?" active":""}`} onClick={() => setLang("zh")}>中文</button>
        </div>
        <div className="user-chip" onClick={() => setShowUserPanel(true)}>
          <Avatar name={currentUser?.name||""} src={currentUser?.avatar} size={30} ring />
          <div>
            <div className="chip-name">{currentUser?.name}</div>
            {isHost && <div className="chip-role">{t.host}</div>}
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="header"><h1>La Table</h1><div className="divider"/><p>{t.appTagline}</p></div>

      {/* Tabs */}
      <div className="tabs">{TABS.map(({k,l}) => <button key={k} className={`tab${tab===k?" active":""}`} onClick={() => setTab(k)}>{l}</button>)}</div>

      {/* ── EVENINGS ── */}
      {tab==="events" && <>
        {isHost && <div style={{textAlign:"right",marginBottom:16}}><button className="btn btn-primary" onClick={() => setShowNewEvent(true)}>{t.newEvening}</button></div>}
        {events.length===0 && <div className="empty"><div className="ico">🕯️</div><p>{isHost?t.noEvenings:t.noEveningsGuest}</p></div>}
        {events.map(ev => (
          <div key={ev.id} className="event-card">
            <div className="event-header">
              <div className="event-left" onClick={() => setOpenEvents(p => ({...p,[ev.id]:!p[ev.id]}))}>
                <div className="event-date-lbl">{shortDate(ev.date,lang)}</div>
                <div className="event-title">{ev.title}</div>
                <div className="event-meta">{ev.dishes.length} {lang==="zh"?"道菜":`dish${ev.dishes.length!==1?"es":""}`}</div>
              </div>
              <div className="event-actions">
                <button className="btn btn-ghost" style={{fontSize:".68rem"}} onClick={() => setShowVoteModal(ev.id)}>{t.voteBtn}</button>
                {isHost && <button className="btn-icon" onClick={() => askConfirm(t.deleteEvening, () => deleteEvent(ev.id))}>🗑</button>}
                <span className={`chevron${openEvents[ev.id]?" open":""}`} onClick={() => setOpenEvents(p=>({...p,[ev.id]:!p[ev.id]}))} >▾</span>
              </div>
            </div>
            {openEvents[ev.id] && (
              <div className="dishes-grid">
                {ev.dishes.map(dish => (
                  <div key={dish.id} className="dish-card">
                    {isHost && <button className="dish-del" onClick={e => { e.stopPropagation(); askConfirm(t.deleteDish, () => deleteDish(ev.id,dish.id)); }}>🗑</button>}
                    <div onClick={() => setSelectedDish({dish,eventId:ev.id})}>
                      <div className="dish-thumb">
                        {thumbSrc(dish)?<img src={thumbSrc(dish)} alt={dish.name}/>:<span className="dish-placeholder">🍽️</span>}
                        {dish.votes>0 && <div className="vote-badge">♥ {dish.votes}</div>}
                      </div>
                      <div className="dish-body">
                        <div className="dish-name">{dish.name}</div>
                        {dish.description && <div className="dish-desc">{dish.description}</div>}
                        <div className="dish-footer">
                          <span>{dish.images.length} {dish.images.length===1?t.photo:t.photos}</span>
                          <span>{dish.feedback.length} {dish.feedback.length===1?t.note:t.notes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {isHost && <div className="add-dish-tile" onClick={() => setShowNewDish(ev.id)}><span className="add-dish-icon">＋</span><span>{t.addDish}</span></div>}
              </div>
            )}
          </div>
        ))}
      </>}

      {/* ── DISHES ── */}
      {tab==="dishes" && <>
        <div className="row-between">
          <div><div className="sec-title">{t.dishRanking}</div><div style={{fontFamily:"'DM Mono',monospace",fontSize:".65rem",color:C.textDim,marginTop:2}}>{t.rankedByVotes}</div></div>
        </div>
        {allDishesRanked.length===0
          ? <div className="empty"><div className="ico">🍽️</div><p>{t.noDishes}</p></div>
          : <div className="rank-list">{allDishesRanked.map((dish,i) => {
              const ev = events.find(e => e.id===dish.eventId);
              return (
                <div key={dish.id} className="rank-item" onClick={() => ev && setSelectedDish({dish:ev.dishes.find(d=>d.id===dish.id)||dish,eventId:dish.eventId})}>
                  <div className="rank-num">{medals[i]||i+1}</div>
                  {thumbSrc(dish)?<img src={thumbSrc(dish)} className="rank-thumb" alt={dish.name}/>:<div className="rank-thumb-ph">🍽️</div>}
                  <div className="rank-info"><div className="rank-name">{dish.name}</div><div className="rank-sub">{dish.eventTitle} · {shortDate(ev?.date||"",lang)}</div></div>
                  <div className="rank-votes">
                    <div className="rank-bar-wrap"><div className="rank-bar-fill" style={{width:`${(dish.votes/maxVotes)*100}%`}}/></div>
                    <div style={{fontFamily:"'DM Mono',monospace",fontSize:".72rem",color:dish.votes?C.accent:C.textDim}}>{dish.votes?`♥ ${dish.votes}`:"—"}</div>
                  </div>
                </div>
              );
            })}</div>
        }
      </>}

      {/* ── VOTE ── */}
      {tab==="vote" && <>
        {events.length===0 && <div className="empty"><div className="ico">🗳️</div><p>{t.noEveningsGuest}</p></div>}
        {events.map(ev => {
          const myVotes = (votesMap[ev.id]||{})[currentUserId]||[];
          return (
            <div key={ev.id} className="event-card" style={{marginBottom:14}}>
              <div className="event-header">
                <div className="event-left" style={{cursor:"default"}}>
                  <div className="event-date-lbl">{shortDate(ev.date,lang)}</div>
                  <div className="event-title">{ev.title}</div>
                </div>
                <button className="btn btn-primary" style={{flexShrink:0}} onClick={() => setShowVoteModal(ev.id)}>
                  {myVotes.length?t.editVotes:`${t.voteBtn} →`}
                </button>
              </div>
              {myVotes.length>0 && (
                <div style={{padding:"10px 20px 13px"}}>
                  <div style={{fontFamily:"'DM Mono',monospace",fontSize:".63rem",color:C.textMuted,marginBottom:6}}>{t.yourPicks}</div>
                  {myVotes.map((id,i) => { const d=ev.dishes.find(x=>x.id===id); return d?(
                    <div key={id} style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                      <span style={{color:C.accentLt,fontFamily:"'DM Mono',monospace",fontSize:".7rem"}}>#{i+1}</span>
                      <span style={{fontSize:"1rem"}}>{d.name}</span>
                    </div>) : null; })}
                </div>
              )}
            </div>
          );
        })}
      </>}

      {/* ── REQUESTS ── */}
      {tab==="requests" && <>
        <div className="row-between">
          <div><div className="sec-title">{t.requests}</div><div style={{fontFamily:"'DM Mono',monospace",fontSize:".65rem",color:C.textDim,marginTop:2}}>{t.requestsDesc}</div></div>
          <button className="btn btn-primary" onClick={() => setShowNewRequest(true)}>{t.newRequest}</button>
        </div>
        {requests.length===0 && <div className="empty"><div className="ico">✨</div><p>{t.noRequests}</p></div>}
        {[...requests].sort((a,b) => a.done-b.done||new Date(b.ts)-new Date(a.ts)).map(req => (
          <div key={req.id} className={`req-card${req.done?" done-card":""}`}>
            <Avatar name={req.authorName} src={avatarOf(req.authorName)} size={34} ring style={{marginTop:2}} />
            <div className="req-body">
              <div className="req-dish">{req.dish}</div>
              {req.note && <div className="req-note">{req.note}</div>}
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span className={`req-status ${req.done?"done":"pending"}`}>{req.done?`✓ ${t.done}`:`· ${t.pending}`}</span>
                <span className="req-meta">{t.requestedBy} {req.authorName}</span>
              </div>
            </div>
            <div className="req-actions">
              {isHost && <button className={req.done?"btn-done":"btn btn-ghost"} style={{fontSize:".66rem",padding:"5px 9px"}} onClick={() => toggleRequest(req.id)}>{req.done?t.markPending:t.markDone}</button>}
              {(isHost||req.authorName===currentUser?.name) && <button className="btn-icon" style={{fontSize:".82rem",alignSelf:"flex-end"}} onClick={() => askConfirm(t.deleteDish,() => deleteRequest(req.id))}>🗑</button>}
            </div>
          </div>
        ))}
      </>}

      {/* ── BELOVED ── */}
      {tab==="beloved" && <BelovedView events={events} votesMap={votesMap} users={users} t={t} lang={lang} />}
    </div>

    {/* ── Modals ── */}
    {selectedDish && (
      <DishModal dish={selectedDish.dish} eventId={selectedDish.eventId} isHost={isHost} currentUser={currentUser} t={t} avatarOf={avatarOf}
        onClose={() => setSelectedDish(null)} onAddFeedback={addFeedback} onAddImages={addImages}
        onRemoveImg={removeImg} onSetThumb={setThumb}
        onUpdateDesc={(eId,dId,desc) => updDish(eId,dId,d=>({...d,description:desc}))} />
    )}
    {showVoteModal && (
      <VoteModal event={events.find(e=>e.id===showVoteModal)} existing={(votesMap[showVoteModal]||{})[currentUserId]||[]}
        currentUser={currentUser} t={t} onVote={picks => castVotes(showVoteModal,picks)} onClose={() => setShowVoteModal(null)} />
    )}
    {showNewEvent && <NewEventModal t={t} onClose={() => setShowNewEvent(false)} onAdd={addEvent} />}
    {showNewDish && <QuickAddModal title={t.addDish2} subtitle={events.find(e=>e.id===showNewDish)?.title?.toUpperCase()} placeholder={t.dishPlaceholder} onClose={() => setShowNewDish(null)} onAdd={name => addDish(showNewDish,name)} />}
    {showNewRequest && <RequestModal t={t} onClose={() => setShowNewRequest(false)} onAdd={addRequest} />}
    {showUserPanel && <UserPanel users={users} currentUser={currentUser} isHost={isHost} t={t}
      onSwitch={id=>{setCUID(id);setShowUserPanel(false);}}
      onAdd={() => setShowNewUser(true)}
      onRemove={id => askConfirm(t.deleteUser,() => removeUser(id))}
      onEditProfile={() => { setShowUserPanel(false); setShowProfile(true); }}
      onClose={() => setShowUserPanel(false)} />}
    {showNewUser && <QuickAddModal title={t.newGuest} placeholder={t.namePlaceholder} label={t.guestName} hint={t.guestHint} existing={users.map(u=>u.name.toLowerCase())} nameTaken={t.nameTaken} onClose={() => setShowNewUser(false)} onAdd={addUser} />}
    {showProfile && <ProfileModal t={t} currentUser={currentUser} onClose={() => setShowProfile(false)} onSave={saveAvatar} />}

    {/* Floating feedback */}
    <button className="fab-feedback" onClick={() => setShowFeedback(true)} title={t.fabLabel}>💬{isHost&&unreadCount>0&&<span className="fab-badge">{unreadCount}</span>}</button>
    {isHost && appFeedbacks.length>0 && <button className="fab-inbox" onClick={() => setShowInbox(true)} title={t.inboxLabel}>📬{unreadCount>0&&<span className="fab-badge">{unreadCount}</span>}</button>}
    {showFeedback && <AppFeedbackModal t={t} currentUser={currentUser} onClose={() => setShowFeedback(false)} onSubmit={addAppFeedback} />}
    {showInbox && <FeedbackInbox t={t} feedbacks={appFeedbacks} onRead={markRead} onDelete={deleteAppFeedback} onClose={() => setShowInbox(false)} />}

    {confirm && (
      <div className="confirm-ov"><div className="confirm-box">
        <h3>{t.areYouSure}</h3><p>{confirm.msg}</p>
        <div className="confirm-acts">
          <button className="btn btn-ghost" onClick={() => setConfirm(null)}>{t.cancel}</button>
          <button className="btn-danger-sm" onClick={() => { confirm.fn(); setConfirm(null); }}>{t.delete}</button>
        </div>
      </div></div>
    )}
    </>
  );
}

// ─── Onboard ──────────────────────────────────────────────────────────────────
function OnboardScreen({ t, lang, setLang, onComplete }) {
  const [name, setName] = useState("");
  return (
    <div className="onboard-ov"><div className="onboard-box">
      <div style={{display:"flex",justifyContent:"center",marginBottom:24}}>
        <div className="lang-toggle">
          <button className={`lang-btn${lang==="en"?" active":""}`} onClick={() => setLang("en")}>EN</button>
          <button className={`lang-btn${lang==="zh"?" active":""}`} onClick={() => setLang("zh")}>中文</button>
        </div>
      </div>
      <h1>La Table</h1><div className="divider"/><div className="sub">{t.appTagline}</div>
      <div className="onboard-field">
        <label>{t.yourName}</label>
        <input type="text" placeholder={t.namePlaceholder} value={name} autoFocus
          style={{fontSize:"1.18rem",padding:"11px 14px"}}
          onChange={e=>setName(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&name.trim()&&onComplete(name.trim())} />
        <div className="onboard-hint">{t.onboardHint}</div>
      </div>
      <button className="btn btn-primary" style={{width:"100%",padding:"12px",fontSize:".82rem"}}
        disabled={!name.trim()} onClick={() => onComplete(name.trim())}>{t.begin}</button>
    </div></div>
  );
}

// ─── Profile Photo Modal ──────────────────────────────────────────────────────
function ProfileModal({ t, currentUser, onClose, onSave }) {
  const fileRef = useRef();
  const [preview, setPreview] = useState(currentUser.avatar || null);

  const handleFile = files => {
    const f = files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" style={{maxWidth:400}} onClick={e=>e.stopPropagation()}>
        <div className="modal-hd">
          <div><div className="modal-sub">{currentUser.name.toUpperCase()}</div><div className="modal-title">{t.profilePicture}</div></div>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="modal-bd">
          <div className="profile-photo-wrap">
            {/* Preview circle — click to upload */}
            <div className="profile-photo-circle" onClick={() => fileRef.current.click()}>
              {preview
                ? <img src={preview} alt="preview" />
                : <Avatar name={currentUser.name} size={110} />
              }
              <div className="profile-photo-overlay">📷</div>
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={e => handleFile(e.target.files)} />
            <p className="profile-hint">{t.profileHint}</p>
            <div className="profile-btns">
              <button className="btn btn-ghost" onClick={() => fileRef.current.click()}>
                {preview ? t.profileChange : t.profileUploadBtn}
              </button>
              {preview && <button className="btn-danger-sm" onClick={() => setPreview(null)}>{t.profileRemove}</button>}
            </div>
          </div>
          <div style={{display:"flex",gap:9,justifyContent:"flex-end",marginTop:20}}>
            <button className="btn btn-ghost" onClick={onClose}>{t.cancel}</button>
            <button className="btn btn-primary" onClick={() => onSave(preview)}>{t.save}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── User Panel ───────────────────────────────────────────────────────────────
function UserPanel({ users, currentUser, isHost, t, onSwitch, onAdd, onRemove, onEditProfile, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" style={{maxWidth:420}} onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div className="modal-title">{t.guests}</div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        <p style={{color:C.textMuted,fontStyle:"italic",fontSize:".87rem",marginBottom:16}}>{t.switchId}</p>
        <div className="user-list">
          {users.map(u => (
            <div key={u.id} className={`user-row${u.id===currentUser.id?" me":""}`}>
              <Avatar name={u.name} src={u.avatar} size={34} ring={u.id===currentUser.id} />
              <div style={{flex:1,minWidth:0}}>
                <div className="uname">{u.name}</div>
                {u.isHost && <div className="urole">{t.HOST}</div>}
              </div>
              {u.id===currentUser.id
                ? <div style={{display:"flex",gap:7,alignItems:"center"}}>
                    <button className="btn btn-ghost" style={{fontSize:".67rem"}} onClick={onEditProfile}>✏️ {t.editProfile}</button>
                    <span style={{fontFamily:"'DM Mono',monospace",fontSize:".62rem",color:C.accentLt}}>{t.you}</span>
                  </div>
                : <>
                    <button className="btn btn-ghost" style={{fontSize:".67rem"}} onClick={() => onSwitch(u.id)}>{t.switchBtn}</button>
                    {isHost && !u.isHost && <button className="btn-icon" onClick={() => onRemove(u.id)}>🗑</button>}
                  </>
              }
            </div>
          ))}
        </div>
        {isHost && <button className="btn btn-ghost" style={{marginTop:12,width:"100%",textAlign:"center"}} onClick={onAdd}>{t.addGuest}</button>}
      </div>
    </div></div>
  );
}

// ─── Dish Modal ───────────────────────────────────────────────────────────────
function DishModal({ dish, eventId, isHost, currentUser, t, avatarOf, onClose, onAddFeedback, onAddImages, onRemoveImg, onSetThumb, onUpdateDesc }) {
  const [fb, setFb] = useState("");
  const [desc, setDesc] = useState(dish.description);
  const [editDesc, setEditDesc] = useState(false);
  const fileRef = useRef();
  const n = dish.images.length;
  const mc = n===1?"n1":n===2?"n2":n===3?"n3":"n4";
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <div className="modal-hd">
          <div><div className="modal-sub">DISH</div><div className="modal-title">{dish.name}</div></div>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="modal-bd">
          {n>0 && <div className={`mosaic ${mc}`}>{dish.images.slice(0,4).map((src,i)=><img key={i} src={src} alt="" style={{cursor:isHost?"pointer":"default"}} onClick={()=>isHost&&onSetThumb(eventId,dish.id,i)}/>)}</div>}
          {isHost && n>1 && <div style={{marginBottom:11}}><label>{t.setThumb}</label><div className="thumbs">{dish.images.map((src,i)=><div key={i} className="thumb-wrap"><img src={src} className={(dish.thumbnail??0)===i?"sel":""} onClick={()=>onSetThumb(eventId,dish.id,i)}/><button className="thumb-rm" onClick={()=>onRemoveImg(eventId,dish.id,i)}>✕</button></div>)}</div></div>}
          {isHost && (
            <div className="upload-z" onClick={()=>fileRef.current.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();onAddImages(eventId,dish.id,e.dataTransfer.files);}}>
              <p>{t.dropPhotos}</p><small>{t.dropHint}</small>
              <input ref={fileRef} type="file" accept="image/*" multiple style={{display:"none"}} onChange={e=>onAddImages(eventId,dish.id,e.target.files)}/>
            </div>
          )}
          <div className="field">
            <label>{t.description}</label>
            {editDesc&&isHost
              ? <><textarea rows={3} value={desc} onChange={e=>setDesc(e.target.value)} style={{marginBottom:7}}/><div style={{display:"flex",gap:7}}><button className="btn btn-primary" style={{fontSize:".7rem"}} onClick={()=>{onUpdateDesc(eventId,dish.id,desc);setEditDesc(false);}}>{t.save}</button><button className="btn btn-ghost" onClick={()=>{setDesc(dish.description);setEditDesc(false);}}>{t.cancel}</button></div></>
              : <div onClick={()=>isHost&&setEditDesc(true)} style={{cursor:isHost?"text":"default",color:dish.description?C.textMuted:C.textDim,fontStyle:"italic",fontSize:"1rem",padding:"4px 0",minHeight:24}}>{dish.description||(isHost?t.clickDesc:t.noDesc)}</div>
            }
          </div>
          <div className="field"><label>{t.votes}</label><span style={{fontFamily:"'DM Mono',monospace",fontSize:".82rem",color:dish.votes?C.accent:C.textDim}}>{dish.votes?`♥ ${dish.votes}`:t.noneYet}</span></div>
          <div className="field">
            <label>{t.guestNotes}</label>
            {dish.feedback.map(f => (
              <div key={f.id} className="fb-item">
                <Avatar name={f.authorName} src={avatarOf(f.authorName)} size={28} ring />
                <div className="fb-item-body"><p>"{f.text}"</p><small>— {f.authorName}</small></div>
              </div>
            ))}
            <div className="fb-row">
              <textarea className="fb-input" rows={2} placeholder={t.leaveNote} value={fb} onChange={e=>setFb(e.target.value)}/>
              <button className="btn btn-primary" style={{alignSelf:"flex-end",flexShrink:0}} onClick={()=>{onAddFeedback(eventId,dish.id,fb);setFb("");}}>{t.post}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Vote Modal ───────────────────────────────────────────────────────────────
function VoteModal({ event, existing, currentUser, t, onVote, onClose }) {
  const [picks, setPicks] = useState(existing.slice(0,3));
  const toggle = id => picks.includes(id)?setPicks(picks.filter(p=>p!==id)):picks.length<3?setPicks([...picks,id]):null;
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div><div className="modal-sub">{event.title.toUpperCase()}</div><div className="modal-title">{t.castVotes}</div></div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        <p style={{color:C.textMuted,fontStyle:"italic",marginBottom:16,fontSize:".92rem"}}>{t.votingAs} <strong style={{color:C.text}}>{currentUser.name}</strong>. {t.chooseUp3}</p>
        {event.dishes.map(d => {
          const rank=picks.indexOf(d.id); const thumb=d.images.length?d.images[d.thumbnail??0]:null;
          return (
            <div key={d.id} className={`vote-item${rank>=0?" picked":""}`} onClick={() => toggle(d.id)}>
              {thumb?<img src={thumb} className="vthumb"/>:<div className="vthumb-ph">🍽️</div>}
              <div style={{flex:1,minWidth:0}}><div style={{fontWeight:600,fontSize:"1rem"}}>{d.name}</div>{d.description&&<div style={{color:C.textMuted,fontStyle:"italic",fontSize:".78rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{d.description}</div>}</div>
              <div className="vrank">{rank>=0?rank+1:""}</div>
            </div>
          );
        })}
        <div style={{display:"flex",gap:9,justifyContent:"flex-end",marginTop:16}}>
          <button className="btn btn-ghost" onClick={onClose}>{t.cancel}</button>
          <button className="btn btn-primary" disabled={!picks.length} onClick={() => onVote(picks)}>{t.submit}{picks.length?` (${picks.length})`:""}</button>
        </div>
      </div>
    </div></div>
  );
}

// ─── New Event Modal ──────────────────────────────────────────────────────────
function NewEventModal({ t, onClose, onAdd }) {
  const [title,setTitle]=useState(""); const [date,setDate]=useState(new Date().toISOString().split("T")[0]);
  const [inp,setInp]=useState(""); const [dishes,setDishes]=useState([]);
  const addD=()=>{if(inp.trim()){setDishes(p=>[...p,inp.trim()]);setInp("");}};
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div className="modal-title">{t.newEvening2}</div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        <div className="field"><label>{t.title}</label><input type="text" placeholder={t.eveningPlaceholder} value={title} onChange={e=>setTitle(e.target.value)}/></div>
        <div className="field"><label>{t.date}</label><input type="date" value={date} onChange={e=>setDate(e.target.value)}/></div>
        <div className="field"><label>{t.dishesLabel}</label>
          {dishes.map((d,i)=><div key={i} className="dish-form-item"><span>{d}</span><button className="btn-danger-sm" onClick={()=>setDishes(p=>p.filter((_,j)=>j!==i))}>✕</button></div>)}
          <div className="new-dish-row"><input type="text" placeholder={t.dishPlaceholder} value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addD()}/><button className="btn btn-ghost" onClick={addD}>+ {t.add}</button></div>
        </div>
        <div style={{display:"flex",gap:9,justifyContent:"flex-end",marginTop:5}}>
          <button className="btn btn-ghost" onClick={onClose}>{t.cancel}</button>
          <button className="btn btn-primary" disabled={!title||!date||!dishes.length} onClick={()=>onAdd(title,date,dishes)}>{t.create}</button>
        </div>
      </div>
    </div></div>
  );
}

// ─── Request Modal ────────────────────────────────────────────────────────────
function RequestModal({ t, onClose, onAdd }) {
  const [dish,setDish]=useState(""); const [note,setNote]=useState("");
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" style={{maxWidth:460}} onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div className="modal-title">{t.requests}</div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        <div className="field"><label>{t.requestTitle}</label><input type="text" placeholder={t.requestPlaceholder} value={dish} autoFocus onChange={e=>setDish(e.target.value)} onKeyDown={e=>e.key==="Enter"&&dish.trim()&&onAdd(dish.trim(),note)}/></div>
        <div className="field"><label>{t.requestNote}</label><textarea rows={2} placeholder={t.requestNotePlaceholder} value={note} onChange={e=>setNote(e.target.value)}/></div>
        <div style={{display:"flex",gap:9,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={onClose}>{t.cancel}</button><button className="btn btn-primary" disabled={!dish.trim()} onClick={()=>onAdd(dish.trim(),note)}>{t.submitRequest}</button></div>
      </div>
    </div></div>
  );
}

// ─── Quick Add Modal ──────────────────────────────────────────────────────────
function QuickAddModal({ title, subtitle, placeholder, label, hint, existing=[], nameTaken="Name taken.", onClose, onAdd }) {
  const [val,setVal]=useState("");
  const taken=existing.includes(val.trim().toLowerCase());
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" style={{maxWidth:390}} onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div>{subtitle&&<div className="modal-sub">{subtitle}</div>}<div className="modal-title">{title}</div></div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        <div className="field">{label&&<label>{label}</label>}
          <input type="text" placeholder={placeholder} value={val} autoFocus onChange={e=>setVal(e.target.value)} onKeyDown={e=>e.key==="Enter"&&val.trim()&&!taken&&onAdd(val.trim())}/>
          {hint&&<div style={{fontFamily:"'DM Mono',monospace",fontSize:".62rem",color:C.textDim,marginTop:4}}>{hint}</div>}
          {taken&&<div style={{color:C.red,fontFamily:"'DM Mono',monospace",fontSize:".65rem",marginTop:3}}>{nameTaken}</div>}
        </div>
        <div style={{display:"flex",gap:9,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={onClose}>{nameTaken==="Name taken."?"Cancel":"取消"}</button><button className="btn btn-primary" disabled={!val.trim()||taken} onClick={()=>onAdd(val.trim())}>Add</button></div>
      </div>
    </div></div>
  );
}

// ─── App Feedback Modal ───────────────────────────────────────────────────────
function AppFeedbackModal({ t, currentUser, onClose, onSubmit }) {
  const [category,setCategory]=useState(t.feedbackCategories[0]);
  const [text,setText]=useState("");
  const [sent,setSent]=useState(false);
  const handle=()=>{ if(!text.trim()) return; onSubmit(category,text.trim()); setSent(true); setTimeout(onClose,1600); };
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" style={{maxWidth:460}} onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div><div className="modal-sub">{currentUser.name.toUpperCase()}</div><div className="modal-title">{t.feedbackTitle}</div></div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        {sent
          ? <div style={{textAlign:"center",padding:"28px 0"}}><div style={{fontSize:"2.2rem",marginBottom:10}}>🙏</div><div style={{fontSize:"1.1rem",color:C.accent,fontWeight:600}}>{t.feedbackThanks}</div></div>
          : <>
              <p style={{color:C.textMuted,fontStyle:"italic",fontSize:".88rem",marginBottom:18}}>{t.feedbackSubtitle}</p>
              <div className="field"><label>{t.feedbackCategory}</label>
                <div className="cat-pills">{t.feedbackCategories.map(c=><button key={c} className={`cat-pill${category===c?" active":""}`} onClick={()=>setCategory(c)}>{c}</button>)}</div>
              </div>
              <div className="field"><label>{t.feedbackText}</label><textarea rows={4} placeholder={t.feedbackPlaceholder} value={text} autoFocus onChange={e=>setText(e.target.value)} style={{resize:"vertical"}}/></div>
              <div style={{display:"flex",gap:9,justifyContent:"flex-end"}}><button className="btn btn-ghost" onClick={onClose}>{t.cancel}</button><button className="btn btn-primary" disabled={!text.trim()} onClick={handle}>{t.feedbackSubmit}</button></div>
            </>
        }
      </div>
    </div></div>
  );
}

// ─── Feedback Inbox ───────────────────────────────────────────────────────────
function FeedbackInbox({ t, feedbacks, onRead, onDelete, onClose }) {
  const sorted=[...feedbacks].sort((a,b)=>a.read-b.read||new Date(b.ts)-new Date(a.ts));
  const fmt=ts=>new Date(ts).toLocaleDateString(undefined,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" style={{maxWidth:520}} onClick={e=>e.stopPropagation()}>
      <div className="modal-hd"><div><div className="modal-sub">HOST VIEW</div><div className="modal-title">{t.inboxTitle}</div></div><button className="modal-x" onClick={onClose}>✕</button></div>
      <div className="modal-bd">
        {sorted.length===0
          ? <div className="empty"><div className="ico">📭</div><p>{t.inboxEmpty}</p></div>
          : sorted.map(fb=>(
            <div key={fb.id} className={`inbox-item${fb.read?"":" unread"}`}>
              <div className="inbox-meta">
                <span className="inbox-cat">{fb.category}</span>
                <span className="inbox-author">{fb.authorName} · {fmt(fb.ts)}{!fb.read&&<span style={{color:C.accentLt,marginLeft:6}}>● {t.inboxUnread}</span>}</span>
              </div>
              <div className="inbox-text">"{fb.text}"</div>
              <div className="inbox-actions">
                {!fb.read&&<button className="btn-done" onClick={()=>onRead(fb.id)}>{t.inboxMarkRead}</button>}
                <button className="btn-icon" style={{fontSize:".85rem"}} onClick={()=>onDelete(fb.id)}>🗑</button>
              </div>
            </div>
          ))
        }
      </div>
    </div></div>
  );
}

// ─── Beloved ─────────────────────────────────────────────────────────────────
function BelovedView({ events, votesMap, users, t, lang }) {
  const allDishes=events.flatMap(e=>e.dishes.map(d=>({...d,eventTitle:e.title,eventDate:e.date})));
  const maxV=Math.max(...allDishes.map(d=>d.votes),1);
  const sorted=[...allDishes].sort((a,b)=>b.votes-a.votes);
  const userFavs={};
  Object.entries(votesMap).forEach(([eId,gm])=>{
    const ev=events.find(e=>e.id===eId);if(!ev)return;
    Object.entries(gm).forEach(([uid,picks])=>{
      if(!userFavs[uid])userFavs[uid]={};
      picks.forEach((dId,rank)=>{
        const dish=ev.dishes.find(d=>d.id===dId);if(!dish)return;
        if(!userFavs[uid][dId])userFavs[uid][dId]={name:dish.name,eventTitle:ev.title,count:0,topRank:rank};
        userFavs[uid][dId].count++;if(rank<userFavs[uid][dId].topRank)userFavs[uid][dId].topRank=rank;
      });
    });
  });
  return (
    <div>
      <div style={{marginBottom:30}}>
        <div className="sec-title" style={{marginBottom:14}}>{t.allTimeBoard}</div>
        {sorted.length===0||sorted.every(d=>d.votes===0)?<div className="empty"><div className="ico">🗳️</div><p>{t.noVotes}</p></div>:(
          <table className="pop-table"><thead><tr><th>#</th><th>{t.dishes}</th><th>{t.evenings}</th><th style={{minWidth:120}}>{t.votes}</th></tr></thead>
          <tbody>{sorted.map((d,i)=>(
            <tr key={d.id}>
              <td>{medals[i]||<span style={{fontFamily:"'DM Mono',monospace",fontSize:".71rem",color:C.textDim}}>{i+1}</span>}</td>
              <td style={{fontWeight:600}}>{d.name}</td>
              <td style={{color:C.textMuted,fontStyle:"italic",fontSize:".85rem"}}>{d.eventTitle}</td>
              <td><div style={{display:"flex",alignItems:"center",gap:8}}><div className="bar-wrap"><div className="bar-fill" style={{width:`${(d.votes/maxV)*100}%`}}/></div><span style={{fontFamily:"'DM Mono',monospace",fontSize:".71rem",color:d.votes?C.accent:C.textDim}}>{d.votes}</span></div></td>
            </tr>))}</tbody></table>
        )}
      </div>
      {Object.keys(userFavs).length>0&&(
        <div>
          <div className="sec-title" style={{marginBottom:14}}>{t.byGuest}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(205px,1fr))",gap:10}}>
            {Object.entries(userFavs).map(([uid,dishes])=>{
              const u=users.find(x=>x.id===uid);if(!u)return null;
              const top=Object.values(dishes).sort((a,b)=>b.count-a.count||a.topRank-b.topRank).slice(0,3);
              return(
                <div key={uid} style={{background:"#fff",border:`1px solid ${C.border}`,borderRadius:10,padding:"14px 16px",boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                    <Avatar name={u.name} src={u.avatar} size={26} ring />
                    <span style={{fontFamily:"'DM Mono',monospace",fontSize:".68rem",color:C.accentLt}}>{u.name}</span>
                  </div>
                  {top.map((d,i)=>(<div key={i} style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><span style={{fontSize:".88rem"}}>{medals[i]}</span><div><div style={{fontWeight:600,fontSize:".88rem"}}>{d.name}</div><div style={{fontSize:".68rem",color:C.textMuted,fontStyle:"italic"}}>{d.eventTitle}</div></div></div>))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
