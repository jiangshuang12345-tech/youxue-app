const lessonData = [
  {
    type: "双师智学课课时",
    expiry: "2027-07-29 23:59:59",
    count: 2344,
    icon: "📘",
    variant: "standard",
  },
  {
    type: "双师智学体验课课时",
    expiry: "2026-12-31 23:59:59",
    count: 8,
    icon: "🧭",
    variant: "trial",
  },
];

const validityData = [
  { status: "未激活", count: 100, order: "251111000658460507", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "未激活", count: 100, order: "251111000658460504", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "未激活", count: 100, order: "251111000658460501", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "未激活", count: 100, order: "251111000658460498", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "未激活", count: 100, order: "251111000658460495", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "未激活", count: 100, order: "251111000658460492", date: "2025-11-11", expiry: "激活后计算有效期" },
  { status: "兑换赠课", count: 71, order: "251111000658460489", date: "2025-11-11", expiry: "2027-07-29 23:59:59", active: true },
];

const ledgerData = [
  { month: "2026年08月", title: "正常结束 - VIPKID主修智学双师体系", date: "2026-08-21", amount: -1, kind: "expense" },
  { month: "2026年08月", title: "正常结束 - VIPKID主修智学双师体系", date: "2026-08-21", amount: -1, kind: "expense" },
  { month: "2026年08月", title: "正常结束 - VIPKID主修智学双师体系", date: "2026-08-20", amount: -1, kind: "expense" },
  { month: "2026年07月", title: "转换活动返还", date: "2026-07-16", amount: 1, kind: "income", source: "gift" },
  { month: "2026年07月", title: "转换活动返还", date: "2026-07-16", amount: 1, kind: "income", source: "gift" },
  { month: "2026年07月", title: "转换活动返还", date: "2026-07-16", amount: 1, kind: "income", source: "gift" },
  { month: "2026年05月", title: "购买课程包", date: "2026-05-11", amount: 432, kind: "income", source: "purchase", order: "2605111000668640306" },
  { month: "2026年01月", title: "购买课程包获赠课时", date: "2026-01-23", amount: 144, kind: "income", source: "gift", order: "2601231000663216832" },
  { month: "2026年01月", title: "购买课程包", date: "2026-01-23", amount: 648, kind: "income", source: "purchase", order: "2601231000663178652" },
  { month: "2026年01月", title: "新用户赠送 - VIPKID主修双师智学体系", date: "2026-01-15", amount: 5, kind: "income", source: "gift", order: "2601151000662475899" },
];
const orderData = [
  { id:"2511061000658408340", user:"Lucas - 田佳测试333", avatar:"🤖", status:"refunded", statusText:"已退款", title:"神奇高频词", product:"神奇高频词", qty:30, price:"9.90", paid:"9.90", created:"2025-11-06 19:31:24", paidAt:"2025-11-06 19:31:35" },
  { id:"260623120000001", user:"testrichrich - 测试", avatar:"👩‍🎓", status:"pending", statusText:"待支付", title:"测试拼单活动成人续费10课时", product:"English in the Family--家庭外教口语课", qty:10, price:"0.01", paid:"0.01", created:"2026-06-23 12:51:05", paidAt:"—" },
  { id:"1782190264863-46", user:"Lucas - 田佳测试333", avatar:"🤖", status:"completed", statusText:"已完成", title:"中国故事英文演绎课", product:"中国故事英文演绎课", qty:1, price:"0.00", paid:"0.00", created:"2026-06-23 12:51:05", paidAt:"2026-06-23 12:51:05" },
  { id:"2605111000668640306", user:"Alex - 智学用户", avatar:"🐥", status:"completed", statusText:"已完成", title:"兑换-240课时主修双师智学体系课", product:"Major Course Co-teaching AI Version--VIPKID主修双师智学体系", qty:240, price:"5400.00", paid:"5400.00", created:"2026-05-11 10:18:26", paidAt:"2026-05-11 10:19:02" },
  { id:"2604101000661000301", user:"test_new_G4 - 新打标用户", avatar:"🐣", status:"processing", statusText:"处理中", title:"VIPKID美国小学课程", product:"VIPKID美国小学课程", qty:1, price:"9.90", paid:"9.90", created:"2026-04-10 09:12:10", paidAt:"2026-04-10 09:12:32" }
];

const studyCardData = [
  { id: "smart", icon: "📘", title: "双师智学", desc: "AI + 外教双师课堂", action: "去学习", color: "smart" },
  { id: "adventure", icon: "🗺️", title: "冒险岛", desc: "趣味闯关学单词", action: "去探险", color: "adventure" },
  { id: "reading", icon: "📖", title: "绘本馆", desc: "分级阅读随时听", action: "去阅读", color: "reading" },
  { id: "review", icon: "✨", title: "每日复习", desc: "巩固今日所学", action: "去复习", color: "review" },
];

const smartUnitData = {
  u1: { title: "Unit 1 打招呼", desc: "用简单句子和新朋友打招呼" },
  u2: { title: "Unit 2 颜色", desc: "认识生活中的常见颜色" },
  u3: { title: "Unit 3 数字", desc: "从 1 数到 10，一起数一数" },
  u4: { title: "Unit 4 动物", desc: "拜访农场里可爱的小动物" },
};

const smartLessonData = [
  { unit: "u1", id: "u1-l1", title: "Hello!", desc: "学会说你好", status: "done", duration: "10 min" },
  { unit: "u1", id: "u1-l2", title: "What's your name?", desc: "介绍自己的名字", status: "ready", duration: "10 min" },
  { unit: "u1", id: "u1-l3", title: "Nice to meet you", desc: "认识新朋友", status: "locked", duration: "10 min" },
  { unit: "u2", id: "u2-l1", title: "Red and Blue", desc: "红色和蓝色", status: "locked", duration: "12 min" },
  { unit: "u2", id: "u2-l2", title: "Yellow Sun", desc: "黄色的太阳", status: "locked", duration: "12 min" },
  { unit: "u2", id: "u2-l3", title: "Color Mix", desc: "颜色变变变", status: "locked", duration: "12 min" },
  { unit: "u3", id: "u3-l1", title: "Count 1-5", desc: "数一数 1 到 5", status: "locked", duration: "10 min" },
  { unit: "u3", id: "u3-l2", title: "Count 6-10", desc: "数一数 6 到 10", status: "locked", duration: "10 min" },
  { unit: "u3", id: "u3-l3", title: "Number Song", desc: "数字儿歌", status: "locked", duration: "10 min" },
  { unit: "u4", id: "u4-l1", title: "Farm Animals", desc: "农场动物", status: "locked", duration: "14 min" },
  { unit: "u4", id: "u4-l2", title: "Animal Sounds", desc: "听声音猜动物", status: "locked", duration: "14 min" },
  { unit: "u4", id: "u4-l3", title: "My Pet", desc: "介绍我的宠物", status: "locked", duration: "14 min" },
];

const FEEDBACK_TYPE_LABELS = {
  lesson: "课程内容",
  audio: "声音/画质",
  interaction: "操作交互",
  purchase: "购买/课时",
  account: "账号/登录",
  other: "其他",
};

const homePage = document.querySelector("#homePage");
const profileEditPage = document.querySelector("#profileEditPage");
const studyPage = document.querySelector("#studyPage");
const openCourseMap = document.querySelector("#openCourseMap");
const courseSelectPage = document.querySelector("#courseSelectPage");
const realWorldCoursesPage = document.querySelector("#realWorldCoursesPage");
const expertCoursesPage = document.querySelector("#expertCoursesPage");
const smartPage = document.querySelector("#smartPage");
const forcePlanModal = document.querySelector("#forcePlanModal");
const forcePlanStartButton = document.querySelector("#forcePlanStart");
const learningPlanPage = document.querySelector("#learningPlanPage");
const planCalendarPage = document.querySelector("#planCalendarPage");
const extensionPage = document.querySelector("#extensionPage");
const smartSystemPage = document.querySelector("#smartSystemPage");
const smartSystemArtwork = document.querySelector(".smart-system-artwork");
const smartSystemWeekSlider = document.querySelector("#smartSystemWeekSlider");
const courseReportPage = document.querySelector("#courseReportPage");
const vipPage = document.querySelector("#vipPage");
const vipScrollPane = document.querySelector("#vipPage .vip-scroll-pane");
const vipMembershipTab = document.querySelector("#vipMembershipTab");
const vipCoinTab = document.querySelector("#vipCoinTab");
const lessonsPage = document.querySelector("#lessonsPage");
const lessonEntry = document.querySelector("#lessonEntry");
const backToHome = document.querySelector("#backToHome");
const lessonList = document.querySelector("#lessonList");
const lessonDetailsPage = document.querySelector("#lessonDetailsPage");
const validityList = document.querySelector("#validityList");
const ledgerList = document.querySelector("#ledgerList");
const incomeFilters = document.querySelector("#incomeFilters");
const ordersPage = document.querySelector("#ordersPage");
const orderDetailPage = document.querySelector("#orderDetailPage");
const ordersList = document.querySelector("#ordersList");
const tabBar = document.querySelector("#tabBar");
const ratingModal = document.querySelector("#ratingModal");
const surveyInviteModal = document.querySelector("#surveyInviteModal");
const surveyH5 = document.querySelector("#surveyH5");
const feedbackSurveyH5 = document.querySelector("#feedbackSurveyH5");
const feedbackModal = document.querySelector("#feedbackModal");
const appToast = document.querySelector("#appToast");
const pageOnboarding = document.querySelector("#pageOnboarding");
const pageOnboardingImage = document.querySelector("#pageOnboardingImage");
const pageOnboardingNext = document.querySelector("#pageOnboardingNext");
const pageOnboardingSkip = document.querySelector("#pageOnboardingSkip");
const pages = [studyPage, courseSelectPage, realWorldCoursesPage, expertCoursesPage, homePage, profileEditPage, lessonsPage, lessonDetailsPage, ordersPage, orderDetailPage, smartPage, learningPlanPage, planCalendarPage, extensionPage, smartSystemPage, courseReportPage, vipPage];
let ledgerTab = "all";
let incomeFilter = "all";
let orderTab = "all";
let activeOrder = null;
let cancelFromList = false;
let currentSmartUnit = "u1";
let currentFeedbackSource = "personal-center";
let feedbackType = "";
let ratingPromptActive = false;
let ratingPromptStage = "closed";
let toastTimer = null;
let pageOnboardingStep = 0;
let pageOnboardingConfig = null;
let pageOnboardingTimer = null;
const memoryStore = new Map();
const paymentModal = document.querySelector("#paymentModal");
const photoPermissionModal = document.querySelector("#photoPermissionModal");
const permissionGuideModal = document.querySelector("#permissionGuideModal");
const prototypeSettings = document.querySelector("#prototypeSettings");
let prototypePhotoPermission = "not_determined";
let qrLongPressTimer = null;
let qrLongPressTriggered = false;

function createPrototypeQr(seed) {
  const size = 25;
  let value = [...seed].reduce((total, char) => total + char.charCodeAt(0), 17);
  const cells = Array.from({ length: size * size }, (_, index) => {
    value = (value * 9301 + 49297 + index) % 233280;
    return value / 233280 > 0.49;
  });
  const finder = (startX, startY) => {
    for (let y = 0; y < 7; y += 1) for (let x = 0; x < 7; x += 1) {
      const edge = x === 0 || x === 6 || y === 0 || y === 6;
      const center = x >= 2 && x <= 4 && y >= 2 && y <= 4;
      cells[(startY + y) * size + startX + x] = edge || center;
    }
  };
  finder(1, 1); finder(size - 8, 1); finder(1, size - 8);
  return cells.map((filled) => `<i${filled ? ' class="is-filled"' : ""}></i>`).join("");
}

function openPayment(order, method) {
  activeOrder = order;
  const isWechat = method === "wechat";
  paymentModal.dataset.method = method;
  document.querySelector("#paymentBrand").textContent = isWechat ? "微信" : "支";
  document.querySelector("#paymentTitle").textContent = isWechat ? "微信支付" : "支付宝支付";
  document.querySelector("#paymentAmount").textContent = `¥ ${order.paid}`;
  renderPaymentQr(`${method}-${order.id}`);
  document.querySelector("#saveQrGuide").textContent = `可长按二维码直接扫码，或保存二维码后打开${isWechat ? "微信" : "支付宝"}，使用“扫一扫—从相册选择”完成支付`;
  document.querySelector("#saveQrFeedback").textContent = "";
  paymentModal.hidden = false;
  document.querySelector("#closePayment").focus();
}

function renderPaymentQr(seed) {
  document.querySelector("#paymentQr").innerHTML = createPrototypeQr(seed);
}

function closePayment() {
  paymentModal.hidden = true;
  photoPermissionModal.hidden = true;
  permissionGuideModal.hidden = true;
  prototypeSettings.hidden = true;
}

function requestSavePaymentQr() {
  if (window.webkit?.messageHandlers?.savePaymentQr) {
    performQrSave();
    return;
  }
  if (prototypePhotoPermission === "not_determined") {
    document.querySelector("#saveQrFeedback").textContent = "正在申请相册权限…";
    photoPermissionModal.hidden = false;
    document.querySelector("#denyPhotoPermission").focus();
    return;
  }
  if (prototypePhotoPermission === "denied") {
    permissionGuideModal.hidden = false;
    document.querySelector("#skipPhotoSettings").focus();
    return;
  }
  performQrSave();
}

function requestLongPressScan() {
  const feedback = document.querySelector("#saveQrFeedback");
  if (!activeOrder) {
    feedback.textContent = "二维码识别失败，请重新打开支付弹窗";
    return;
  }
  const methodName = paymentModal.dataset.method === "wechat" ? "wechat" : "alipay";
  const appName = methodName === "wechat" ? "微信" : "支付宝";
  if (window.webkit?.messageHandlers?.recognizePaymentQr) {
    window.webkit.messageHandlers.recognizePaymentQr.postMessage({
      orderId: activeOrder.id,
      paymentChannel: methodName,
    });
    feedback.textContent = "正在识别二维码…";
    return;
  }
  feedback.textContent = `已触发长按识码，请在${appName}中完成支付`;
}

function beginQrLongPress(event) {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  window.clearTimeout(qrLongPressTimer);
  qrLongPressTriggered = false;
  event.currentTarget.classList.add("is-pressing");
  qrLongPressTimer = window.setTimeout(() => {
    qrLongPressTriggered = true;
    event.currentTarget.classList.remove("is-pressing");
    requestLongPressScan();
  }, 650);
}

function endQrLongPress(event) {
  window.clearTimeout(qrLongPressTimer);
  event.currentTarget.classList.remove("is-pressing");
}

function performQrSave() {
  const qrCells = [...document.querySelectorAll("#paymentQr i")];
  const feedback = document.querySelector("#saveQrFeedback");
  const saveButton = document.querySelector("#savePaymentQr");
  if (!activeOrder || qrCells.length === 0) {
    feedback.textContent = "二维码生成失败，请重新打开支付弹窗";
    return;
  }
  feedback.textContent = "正在生成二维码图片…";
  saveButton.disabled = true;
  const size = 25;
  const cellSize = 24;
  const quietZone = 48;
  const canvas = document.createElement("canvas");
  canvas.width = size * cellSize + quietZone * 2;
  canvas.height = canvas.width;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#111111";
  qrCells.forEach((cell, index) => {
    if (!cell.classList.contains("is-filled")) return;
    context.fillRect(quietZone + (index % size) * cellSize, quietZone + Math.floor(index / size) * cellSize, cellSize, cellSize);
  });
  const methodName = paymentModal.dataset.method === "wechat" ? "wechat" : "alipay";
  const filename = `${methodName}-payment-${activeOrder.id}.png`;
  const imageData = canvas.toDataURL("image/png");

  if (window.webkit?.messageHandlers?.savePaymentQr) {
    window.webkit.messageHandlers.savePaymentQr.postMessage({
      imageBase64: imageData.split(",")[1],
      filename,
      orderId: activeOrder.id,
      paymentChannel: methodName,
    });
    feedback.textContent = "正在保存到相册…";
    return;
  }

  try {
    const link = document.createElement("a");
    link.href = imageData;
    link.download = filename;
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    feedback.textContent = "二维码图片已生成，请查看系统下载内容";
  } catch (error) {
    feedback.textContent = "保存失败，请重试";
  } finally {
    saveButton.disabled = false;
  }
}

window.onPaymentQrSaveResult = (success, errorCode = "") => {
  const feedback = document.querySelector("#saveQrFeedback");
  document.querySelector("#savePaymentQr").disabled = false;
  feedback.textContent = success ? "二维码已保存到相册，请前往对应App扫码支付" : `保存失败${errorCode ? `（${errorCode}）` : ""}，请重试`;
};

window.onPaymentQrRecognizeResult = (success, errorCode = "") => {
  const feedback = document.querySelector("#saveQrFeedback");
  feedback.textContent = success ? "二维码识别成功，正在打开支付 App" : `二维码识别失败${errorCode ? `（${errorCode}）` : ""}，请重试`;
};

function renderLessonCards() {
  lessonList.innerHTML = lessonData
    .map(
      (lesson) => `
        <article class="lesson-card ${lesson.variant === "trial" ? "lesson-card--trial" : ""}" data-lesson-index="${lessonData.indexOf(lesson)}">
          <div class="lesson-visual" aria-hidden="true">${lesson.variant === "trial" ? "✍️" : "📺"}</div>
          <div class="lesson-info">
            <h2>${lesson.type.replace("课时", "")}</h2>
            <button class="lesson-expiry ${lesson.variant === "standard" ? "expiry-link" : ""}" type="button">有效期至: ${lesson.expiry.slice(0, 16)}</button>
          </div>
          <div class="lesson-balance"><span>剩余</span><strong>${lesson.count}<small>课时</small></strong></div>
          <button class="lesson-count" type="button" aria-label="查看剩余 ${lesson.count} 课时明细">课时详情 <i aria-hidden="true">›</i></button>
        </article>
      `,
    )
    .join("");

}

function renderValidity() {
  const sortedValidityData = validityData
    .map((item, index) => ({ item, index }))
    .sort((left, right) => {
      if (left.item.active !== right.item.active) return left.item.active ? -1 : 1;
      const dateComparison = left.item.active
        ? left.item.expiry.localeCompare(right.item.expiry)
        : left.item.date.localeCompare(right.item.date);
      return dateComparison || left.index - right.index;
    })
    .map(({ item }) => item);

  validityList.innerHTML = sortedValidityData.map((item) => `
    <article class="validity-item ${item.active ? "is-active" : ""}">
      <div class="validity-status"><span>${item.status}</span><strong>${item.count}<small>节</small></strong></div>
      <dl>
        <div><dt>购课日期</dt><dd>${item.date}</dd></div>
        <div><dt>有效期</dt><dd>${item.expiry}</dd></div>
        <div><dt>订单编号</dt><dd>${item.order}</dd></div>
      </dl>
      <span class="package-tag">购买课程包</span>
    </article>
  `).join("");
}

function renderLedger() {
  const filtered = ledgerData.filter((item) => {
    if (ledgerTab !== "all" && item.kind !== ledgerTab) return false;
    if (ledgerTab === "income" && incomeFilter !== "all" && item.source !== incomeFilter) return false;
    return true;
  });
  let currentMonth = "";
  ledgerList.innerHTML = filtered.map((item) => {
    const month = item.month !== currentMonth ? `<h3>${item.month}</h3>` : "";
    currentMonth = item.month;
    return `${month}<article class="ledger-row">
      <div><strong>${item.title}</strong><span>${item.date}</span>${item.order ? `<small>订单编号：${item.order}</small>` : ""}</div>
      <b class="${item.amount > 0 ? "positive" : ""}">${item.amount > 0 ? "+" : "−"}${Math.abs(item.amount)}</b>
    </article>`;
  }).join("") || '<p class="empty-state">当前筛选下暂无课时记录</p>';
}

function renderOrders() {
  const filtered = orderData.filter((order) => orderTab === "all" || order.status === orderTab);
  ordersList.innerHTML = filtered.map((order) => `<article class="order-card" data-order-id="${order.id}">
    <div class="order-customer"><span aria-hidden="true">${order.avatar}</span><strong>${order.user}</strong><b>${order.statusText}</b></div>
    <div class="order-product"><h3>${order.title}</h3><p>${order.product}</p><span>×${order.qty}</span></div>
    <div class="order-total"><small>实付</small><strong>¥ ${order.paid}</strong><i>查看详情 ›</i></div>
    ${order.status === "pending" ? '<div class="order-actions"><button class="payment-button payment-button--wechat" data-pay-method="wechat" type="button"><span>微信</span>微信支付</button><button class="payment-button payment-button--alipay" data-pay-method="alipay" type="button"><span>支</span>支付宝支付</button><button class="list-cancel-button" type="button">取消订单</button></div>' : ""}
  </article>`).join("") || '<p class="empty-state">当前状态下暂无订单</p>';
  document.querySelectorAll("[data-order-tab]").forEach((button) => {
    const tab = button.dataset.orderTab;
    button.querySelector("b").textContent = tab === "all" ? orderData.length : orderData.filter((order) => order.status === tab).length;
  });
}

function showOrderDetail(order) {
  activeOrder = order;
  document.querySelector("#orderDetailContent").innerHTML = `<div class="order-detail-main">
    <section class="detail-status-inline"><div><h2>${order.title}</h2><p>${order.product}</p></div><strong>${order.statusText}</strong></section>
    <section class="detail-product-section"><span class="section-label">购买内容</span><h2>${order.title}</h2><div class="detail-product"><div><small>商品名称</small><strong>${order.product}</strong></div><b>× ${order.qty}</b></div><div class="detail-product-price"><span>商品金额</span><strong>¥ ${order.price}</strong></div></section>
    <section class="detail-summary"><div><span class="section-label">订单信息</span><dl class="order-info"><div><dt>订单编号</dt><dd>${order.id}</dd></div><div><dt>下单时间</dt><dd>${order.created}</dd></div><div><dt>支付时间</dt><dd>${order.paidAt}</dd></div></dl><div class="detail-paid"><span>实付金额</span><strong>¥ ${order.paid}</strong></div></div></section>
    ${order.status === "pending" ? '<div class="detail-status-actions"><button class="detail-pay-button detail-pay-button--wechat" data-detail-pay-method="wechat" type="button"><span>微信</span>微信支付</button><button class="detail-pay-button detail-pay-button--alipay" data-detail-pay-method="alipay" type="button"><span>支</span>支付宝支付</button><button class="cancel-order-button" type="button" id="cancelOrder">取消订单</button></div>' : ""}</div>`;
  showPage(orderDetailPage, `#order-${order.id}`);
}

function renderStudyCards() {
  const grid = document.querySelector("#studyPage .study-grid");
  if (!grid) return;
  grid.innerHTML = studyCardData.map((card) => `
    <article class="study-card study-card--${card.color}" data-study-card="${card.id}">
      <div class="study-card-icon" aria-hidden="true">${card.icon}</div>
      <h2>${card.title}</h2>
      <p>${card.desc}</p>
      <span>${card.action} ›</span>
    </article>
  `).join("");
}

function renderSmartLessons() {
  const list = document.querySelector("#smartLessonList");
  if (!list) return;
  const unit = smartUnitData[currentSmartUnit];
  document.querySelector("#smartUnitTitle").textContent = unit.title;
  document.querySelector("#smartUnitDesc").textContent = unit.desc;
  const doneCount = smartLessonData.filter((lesson) => lesson.status === "done").length;
  document.querySelector("#smartProgressText").textContent = `${doneCount} / ${smartLessonData.length}`;

  list.innerHTML = smartLessonData
    .filter((lesson) => lesson.unit === currentSmartUnit)
    .map((lesson) => {
      const isDone = lesson.status === "done";
      const isLocked = lesson.status === "locked";
      const badge = isDone ? "已完成" : isLocked ? "未解锁" : "可学习";
      const buttonText = isDone ? "评价本节课" : isLocked ? "先完成前面的" : "去上课";
      return `
        <article class="smart-lesson-card ${isDone ? "is-done" : ""} ${isLocked ? "is-locked" : ""}" data-lesson-id="${lesson.id}">
          <span class="lesson-badge">${badge}</span>
          <h4>${lesson.title}</h4>
          <p>${lesson.desc}</p>
          <div class="lesson-meta"><span>⏱ ${lesson.duration}</span></div>
          <button type="button" data-lesson-action="${isLocked ? "locked" : "start"}">${buttonText}</button>
        </article>
      `;
    })
    .join("");
}

function setSmartUnit(unit) {
  currentSmartUnit = unit;
  document.querySelectorAll("[data-smart-unit]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.smartUnit === unit);
  });
  renderSmartLessons();
}

function completeLesson(lessonId) {
  const lesson = smartLessonData.find((item) => item.id === lessonId);
  if (!lesson || lesson.status === "locked") return;
  if (lesson.status !== "done") {
    lesson.status = "done";
    const next = smartLessonData.find((item) => item.unit === lesson.unit && item.status === "locked");
    if (next) next.status = "ready";
  }
  renderSmartLessons();
  window.setTimeout(() => maybePromptRating(), 400);
}

function showLessonDetailTab(tabName) {
  document.querySelectorAll("[data-detail-tab]").forEach((button) => button.classList.toggle("is-active", button.dataset.detailTab === tabName));
  document.querySelectorAll("[data-detail-panel]").forEach((panel) => { panel.hidden = panel.dataset.detailPanel !== tabName; });
  showPage(lessonDetailsPage, tabName === "ledger" ? "#ledger" : "#validity");
}

const pageOnboardingConfigs = new Map([
  [studyPage, {
    id: "study",
    label: "优学中心",
    images: [
      "assets/onboarding/study-01.webp",
      "assets/onboarding/study-02.webp",
      "assets/onboarding/study-03.webp",
      "assets/onboarding/study-04.webp",
      "assets/onboarding/study-05.webp",
      "assets/onboarding/study-06.webp",
    ],
    steps: [
      { next: { left: "66%", top: "49%", width: "15%", height: "22%" }, skip: { left: "79%", top: "49%", width: "14%", height: "22%" } },
      { next: { left: "37%", top: "58%", width: "18%", height: "23%" }, skip: { left: "51%", top: "58%", width: "16%", height: "23%" } },
      { next: { left: "37%", top: "58%", width: "18%", height: "23%" }, skip: { left: "51%", top: "58%", width: "16%", height: "23%" } },
      { next: { left: "37%", top: "58%", width: "18%", height: "23%" }, skip: { left: "51%", top: "58%", width: "16%", height: "23%" } },
      { next: { left: "37%", top: "58%", width: "18%", height: "23%" }, skip: { left: "51%", top: "58%", width: "16%", height: "23%" } },
      { next: { left: "39%", top: "48%", width: "20%", height: "28%" } },
    ],
  }],
  [smartPage, {
    id: "smart",
    label: "双师智学",
    images: [
      "assets/onboarding/smart-01.webp",
      "assets/onboarding/smart-02.webp",
      "assets/onboarding/smart-03.webp",
      "assets/onboarding/smart-04.webp",
    ],
  }],
  [extensionPage, {
    id: "extension",
    label: "拓展学习",
    images: ["assets/onboarding/extension-01.webp"],
    finishOnAnyTap: true,
  }],
  [vipPage, {
    id: "vip",
    label: "会员订阅",
    images: ["assets/onboarding/vip-01.webp"],
    finishOnAnyTap: true,
    next: { left: "35%", top: "51%", width: "15%", height: "14%" },
  }],
]);

const pageOnboardingSeen = new Set();
const pageOnboardingEnabled = false;

function hasSeenPageOnboarding(config) {
  return pageOnboardingSeen.has(config.id);
}

function markPageOnboardingSeen(config) {
  pageOnboardingSeen.add(config.id);
}

function setPageOnboardingHotspots(config) {
  const step = config.steps?.[pageOnboardingStep] || {};
  const next = step.next || config.next || { left: "64%", top: "49%", width: "15%", height: "16%" };
  const skip = step.skip || config.skip || { left: "78%", top: "49%", width: "13%", height: "16%" };
  pageOnboarding.style.setProperty("--guide-next-left", next.left);
  pageOnboarding.style.setProperty("--guide-next-top", next.top);
  pageOnboarding.style.setProperty("--guide-next-width", next.width);
  pageOnboarding.style.setProperty("--guide-next-height", next.height);
  pageOnboarding.style.setProperty("--guide-skip-left", skip.left);
  pageOnboarding.style.setProperty("--guide-skip-top", skip.top);
  pageOnboarding.style.setProperty("--guide-skip-width", skip.width);
  pageOnboarding.style.setProperty("--guide-skip-height", skip.height);
}

function renderPageOnboarding() {
  if (!pageOnboardingConfig) return;
  const total = pageOnboardingConfig.images.length;
  pageOnboardingImage.src = pageOnboardingConfig.images[pageOnboardingStep];
  pageOnboardingImage.alt = `${pageOnboardingConfig.label}新手引导，第 ${pageOnboardingStep + 1} 步，共 ${total} 步`;
  pageOnboardingNext.setAttribute("aria-label", pageOnboardingStep === total - 1 ? "我知道了" : "下一步");
  pageOnboardingSkip.hidden = total === 1;
  setPageOnboardingHotspots(pageOnboardingConfig);
  const nextImage = pageOnboardingConfig.images[pageOnboardingStep + 1];
  if (nextImage) new Image().src = nextImage;
}

function closePageOnboarding(remember = true) {
  window.clearTimeout(pageOnboardingTimer);
  if (remember && pageOnboardingConfig) markPageOnboardingSeen(pageOnboardingConfig);
  pageOnboarding.hidden = true;
  pageOnboarding.setAttribute("aria-hidden", "true");
  pageOnboardingConfig = null;
  pageOnboardingStep = 0;
}

function advancePageOnboarding() {
  if (!pageOnboardingConfig) return;
  if (pageOnboardingStep >= pageOnboardingConfig.images.length - 1) {
    closePageOnboarding(true);
    return;
  }
  pageOnboardingStep += 1;
  renderPageOnboarding();
}

function maybeOpenPageOnboarding(targetPage) {
  if (!pageOnboardingEnabled) return;
  const config = pageOnboardingConfigs.get(targetPage);
  if (!config || hasSeenPageOnboarding(config) || targetPage.hidden) return;
  pageOnboardingConfig = config;
  pageOnboardingStep = 0;
  renderPageOnboarding();
  pageOnboarding.hidden = false;
  pageOnboarding.setAttribute("aria-hidden", "false");
  pageOnboardingNext.focus({ preventScroll: true });
}

function handlePageOnboardingAction(event) {
  event.preventDefault();
  if (event.target === pageOnboardingSkip) closePageOnboarding(true);
  else advancePageOnboarding();
}

pageOnboarding.addEventListener("pointerup", handlePageOnboardingAction);
pageOnboarding.addEventListener("click", (event) => {
  if (event.detail === 0) handlePageOnboardingAction(event);
});
document.addEventListener("keydown", (event) => {
  if (pageOnboarding.hidden) return;
  if (event.key === "Escape") closePageOnboarding(true);
});

function showPage(targetPage, hash) {
  window.clearTimeout(pageOnboardingTimer);
  if (!pageOnboarding.hidden) closePageOnboarding(false);
  if (targetPage !== courseSelectPage) window.closeCoursePlazaGuide?.();
  pages.forEach((page) => { page.hidden = page !== targetPage; });
  targetPage.classList.remove("is-entering");
  void targetPage.offsetWidth;
  targetPage.classList.add("is-entering");
  window.history.replaceState(null, "", hash);
  window.scrollTo({ top: 0, behavior: "smooth" });
  syncChrome(targetPage);

  window.setTimeout(() => {
    const heading = targetPage.querySelector("h1");
    heading?.focus({ preventScroll: true });
  }, 120);
  pageOnboardingTimer = window.setTimeout(() => maybeOpenPageOnboarding(targetPage), 180);
  if (targetPage === smartPage) window.setTimeout(maybeOpenForcePlanModal, 320);
}

function openCourseReport() {
  showPage(courseReportPage, "#course-report");
}

function openCourseSelection() {
  showPage(courseSelectPage, "#courses");
}

function openRealWorldCourses() {
  showPage(realWorldCoursesPage, "#real-world-courses");
}
window.openRealWorldCourses = openRealWorldCourses;

function returnToSmartFromReport() {
  showPage(smartPage, "#smart");
  window.setTimeout(() => openRatingPrompt("ask"), 260);
}

function navTo(tabId) {
  if (tabId === "study" && !studyPage.hidden) return;
  if (tabId === "smart" && !smartPage.hidden) return;
  if (tabId === "extension" && !extensionPage.hidden) return;
  if (tabId === "vip" && !vipPage.hidden) return;
  if (tabId === "study") showPage(studyPage, "#study");
  else if (tabId === "smart") showPage(smartPage, "#smart");
  else if (tabId === "extension") showPage(extensionPage, "#extension");
  else showPage(vipPage, "#vip");
}

function showVipPlan(plan) {
  const isCoinPlan = plan === "coin";
  vipPage.classList.toggle("is-coin-plan", isCoinPlan);
  vipMembershipTab.classList.toggle("is-active", !isCoinPlan);
  vipMembershipTab.setAttribute("aria-selected", String(!isCoinPlan));
  vipCoinTab.classList.toggle("is-active", isCoinPlan);
  vipCoinTab.setAttribute("aria-selected", String(isCoinPlan));
  if (!isCoinPlan) vipScrollPane.scrollTop = 0;
}

function syncChrome(targetPage) {
  tabBar.hidden = true;
}

function readStore(key, fallback = null) {
  try {
    const value = window.localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return memoryStore.has(key) ? memoryStore.get(key) : fallback;
  }
}

function writeStore(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    memoryStore.set(key, value);
  }
}

function showToast(message, duration = 2200) {
  appToast.textContent = message;
  appToast.hidden = false;
  window.clearTimeout(toastTimer);
  window.requestAnimationFrame(() => appToast.classList.add("is-visible"));
  toastTimer = window.setTimeout(() => {
    appToast.classList.remove("is-visible");
    window.setTimeout(() => { appToast.hidden = true; }, 250);
  }, duration);
}

lessonEntry.addEventListener("click", () => showPage(lessonsPage, "#lessons"));
document.querySelector("#orderEntry").addEventListener("click", () => showPage(ordersPage, "#orders"));
document.querySelector("#backOrdersHome").addEventListener("click", () => showPage(homePage, "#home"));
document.querySelector("#backToOrders").addEventListener("click", () => showPage(ordersPage, "#orders"));
backToHome.addEventListener("click", () => showPage(homePage, "#home"));
document.querySelectorAll("[data-back='lessons']").forEach((button) => button.addEventListener("click", () => showPage(lessonsPage, "#lessons")));
document.querySelectorAll("[data-detail-tab]").forEach((button) => button.addEventListener("click", () => showLessonDetailTab(button.dataset.detailTab)));
lessonList.addEventListener("click", (event) => {
  if (event.target.closest(".expiry-link")) showLessonDetailTab("validity");
  if (event.target.closest(".lesson-count")) showLessonDetailTab("ledger");
});
document.querySelectorAll("[data-ledger-tab]").forEach((button) => button.addEventListener("click", () => {
  ledgerTab = button.dataset.ledgerTab;
  document.querySelectorAll("[data-ledger-tab]").forEach((item) => item.classList.toggle("is-active", item === button));
  incomeFilters.hidden = ledgerTab !== "income";
  renderLedger();
}));
document.querySelectorAll("[data-income-filter]").forEach((button) => button.addEventListener("click", () => {
  incomeFilter = button.dataset.incomeFilter;
  document.querySelectorAll("[data-income-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
  renderLedger();
}));
document.querySelectorAll("[data-order-tab]").forEach((button) => button.addEventListener("click", () => {
  orderTab = button.dataset.orderTab;
  document.querySelectorAll("[data-order-tab]").forEach((item) => item.classList.toggle("is-active", item === button));
  document.querySelector("#orderFilterTitle").textContent = button.querySelector("span").textContent;
  renderOrders();
}));
ordersList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-order-id]"); if (!card) return;
  const order = orderData.find((item) => item.id === card.dataset.orderId);
  const paymentButton = event.target.closest("[data-pay-method]");
  if (paymentButton) { openPayment(order, paymentButton.dataset.payMethod); return; }
  if (event.target.closest(".list-cancel-button")) { activeOrder = order; cancelFromList = true; document.querySelector("#cancelModal").hidden = false; return; }
  showOrderDetail(order);
});
document.querySelector("#orderDetailContent").addEventListener("click", (event) => {
  const detailPaymentButton = event.target.closest("[data-detail-pay-method]");
  if (detailPaymentButton && activeOrder?.status === "pending") {
    openPayment(activeOrder, detailPaymentButton.dataset.detailPayMethod);
    return;
  }
  if (event.target.closest("#cancelOrder")) { cancelFromList = false; document.querySelector("#cancelModal").hidden = false; }
});
document.querySelector("#keepOrder").addEventListener("click", () => { document.querySelector("#cancelModal").hidden = true; });
document.querySelector("#closePayment").addEventListener("click", closePayment);
document.querySelector("#paymentQr").addEventListener("pointerdown", beginQrLongPress);
document.querySelector("#paymentQr").addEventListener("pointerup", endQrLongPress);
document.querySelector("#paymentQr").addEventListener("pointercancel", endQrLongPress);
document.querySelector("#paymentQr").addEventListener("pointerleave", endQrLongPress);
document.querySelector("#paymentQr").addEventListener("contextmenu", (event) => {
  event.preventDefault();
  if (!qrLongPressTriggered) requestLongPressScan();
});
document.querySelector("#savePaymentQr").addEventListener("click", requestSavePaymentQr);
document.querySelector("#allowPhotoPermission").addEventListener("click", () => {
  prototypePhotoPermission = "authorized";
  photoPermissionModal.hidden = true;
  requestSavePaymentQr();
});
document.querySelector("#denyPhotoPermission").addEventListener("click", () => {
  prototypePhotoPermission = "denied";
  photoPermissionModal.hidden = true;
  document.querySelector("#saveQrFeedback").textContent = "未获得相册权限，暂时无法保存";
  permissionGuideModal.hidden = false;
  document.querySelector("#skipPhotoSettings").focus();
});
document.querySelector("#skipPhotoSettings").addEventListener("click", () => { permissionGuideModal.hidden = true; });
document.querySelector("#openPhotoSettings").addEventListener("click", () => {
  permissionGuideModal.hidden = true;
  prototypeSettings.hidden = false;
  updatePrototypeSettings();
});
document.querySelectorAll("[data-photo-setting]").forEach((button) => button.addEventListener("click", () => {
  prototypePhotoPermission = button.dataset.photoSetting;
  updatePrototypeSettings();
}));
document.querySelector("#backFromSettings").addEventListener("click", () => {
  prototypeSettings.hidden = true;
  document.querySelector("#saveQrFeedback").textContent = ["authorized", "limited"].includes(prototypePhotoPermission) ? "权限已开启，请点击保存二维码" : "相册权限仍未开启";
});
function updatePrototypeSettings() {
  document.querySelectorAll("[data-photo-setting]").forEach((button) => button.classList.toggle("is-selected", button.dataset.photoSetting === prototypePhotoPermission));
}

function getRatingState() {
  return readStore("yx_rating_state", { status: "pending", dismissCount: 0, lastDismissed: 0 });
}

function setRatingState(state) {
  writeStore("yx_rating_state", state);
}

function maybePromptRating(force = false) {
  const state = getRatingState();
  if (!force && ["rated", "feedback"].includes(state.status)) return;
  if (!force && state.status === "dismissed") {
    const coolDown = state.dismissCount >= 2 ? 1000 * 60 * 60 * 24 * 7 : 1000 * 60 * 60 * 24;
    if (Date.now() - state.lastDismissed < coolDown) return;
  }
  openRatingPrompt("ask");
}

function openRatingPrompt(step = "ask") {
  showPage(smartPage, "#smart");
  if (ratingPromptActive && !ratingModal.hidden) {
    if (ratingPromptStage !== step) setRatingStep(step);
    return;
  }
  ratingPromptActive = true;
  ratingModal.hidden = false;
  setRatingStep(step);
  ratingModal.querySelector(".rating-close")?.focus();
}

function setRatingStep(step) {
  ratingPromptStage = step;
  document.querySelector("#ratingStepAsk").hidden = step !== "ask";
  document.querySelector("#ratingStepPraise").hidden = step !== "praise";
}

function closeRatingPrompt() {
  ratingModal.hidden = true;
  ratingPromptActive = false;
  ratingPromptStage = "closed";
}

function keepRatingOnSmartPage() {
  if (!smartPage.hidden && courseReportPage.hidden) return;
  showPage(smartPage, "#smart");
}

function updateFeedbackSurveySubmitState() {
  const category = document.querySelector("#feedbackSurveyOptions button.is-selected");
  const description = document.querySelector("#feedbackSurveyDesc").value.trim();
  const courseSelected = document.querySelector(".feedback-course-options button.is-selected");
  const requiresCourse = category?.dataset.feedbackCategory === "course";
  const enabled = Boolean(category && description && (!requiresCourse || courseSelected));
  const submit = document.querySelector("#submitFeedbackSurveyH5");
  submit.disabled = !enabled;
  submit.setAttribute("aria-disabled", String(!enabled));
}

let feedbackScreenshotUrls = [];

function renderFeedbackScreenshots() {
  const list = document.querySelector("#feedbackScreenshotList");
  list.querySelectorAll(".feedback-screenshot-item").forEach((item) => item.remove());
  feedbackScreenshotUrls.forEach((url, index) => {
    const item = document.createElement("div");
    item.className = "feedback-screenshot-item";
    item.innerHTML = `<img src="${url}" alt="问题截图 ${index + 1}"><button class="feedback-screenshot-remove" type="button" aria-label="删除问题截图 ${index + 1}">×</button>`;
    item.querySelector("button").addEventListener("click", () => {
      URL.revokeObjectURL(feedbackScreenshotUrls[index]);
      feedbackScreenshotUrls.splice(index, 1);
      renderFeedbackScreenshots();
    });
    list.insertBefore(item, document.querySelector("#addFeedbackScreenshot"));
  });
  document.querySelector("#addFeedbackScreenshot").hidden = feedbackScreenshotUrls.length >= 3;
}

function resetFeedbackScreenshots() {
  feedbackScreenshotUrls.forEach((url) => URL.revokeObjectURL(url));
  feedbackScreenshotUrls = [];
  document.querySelector("#feedbackScreenshotInput").value = "";
  renderFeedbackScreenshots();
}

function openSurveyInvite() {
  closeRatingPrompt();
  surveyInviteModal.hidden = false;
}

function closeSurveyInvite() {
  surveyInviteModal.hidden = true;
}

function openSurveyH5() {
  closeSurveyInvite();
  surveyH5.hidden = false;
  document.querySelector("#surveyComplete").hidden = true;
  document.querySelector("#submitSurvey").hidden = false;
  document.querySelectorAll("[data-survey-choice]").forEach((button) => button.classList.remove("is-selected"));
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeSurveyH5() {
  surveyH5.hidden = true;
}

function openFeedbackSurveyH5(source = "rating-prompt") {
  currentFeedbackSource = source;
  closeRatingPrompt();
  if (source === "rating-prompt") showPage(smartPage, "#smart");
  if (source === "personal-center") showPage(homePage, "#home");
  feedbackSurveyH5.hidden = false;
  document.querySelectorAll("#feedbackSurveyOptions button").forEach((button) => button.classList.remove("is-selected"));
  document.querySelector("#feedbackCoursePicker").hidden = true;
  document.querySelectorAll(".feedback-course-options button").forEach((button) => {
    button.classList.remove("is-selected");
    button.setAttribute("aria-checked", "false");
  });
  document.querySelector("#feedbackSurveyDesc").value = "";
  resetFeedbackScreenshots();
  updateFeedbackSurveySubmitState();
}

function closeFeedbackSurveyH5() {
  feedbackSurveyH5.hidden = true;
}

function dismissRatingPrompt() {
  const state = getRatingState();
  state.status = "dismissed";
  state.dismissCount = (state.dismissCount || 0) + 1;
  state.lastDismissed = Date.now();
  setRatingState(state);
  closeRatingPrompt();
}

function openFeedback(source = "personal-center") {
  currentFeedbackSource = source;
  feedbackModal.hidden = false;
  resetFeedbackForm();
  feedbackModal.querySelector(".feedback-close")?.focus();
}

function closeFeedback() {
  feedbackModal.hidden = true;
}

function resetFeedbackForm() {
  feedbackType = "";
  document.querySelectorAll("#feedbackTypes [data-feedback-type]").forEach((button) => button.classList.remove("is-active"));
  document.querySelector("#feedbackDesc").value = "";
  document.querySelector("#feedbackContact").value = "";
  document.querySelector("#feedbackCount").textContent = "0 / 300";
  document.querySelector("#feedbackError").textContent = "";
  document.querySelector("#feedbackFormPanel").hidden = false;
  document.querySelector("#feedbackSuccessPanel").hidden = true;
}

function validateFeedback() {
  const error = document.querySelector("#feedbackError");
  if (!feedbackType) {
    error.textContent = "请选择一个问题类型";
    return false;
  }
  const desc = document.querySelector("#feedbackDesc").value.trim();
  if (desc.length < 5) {
    error.textContent = "问题描述至少需要 5 个字";
    return false;
  }
  error.textContent = "";
  return true;
}

function submitFeedback() {
  if (!validateFeedback()) return;
  const desc = document.querySelector("#feedbackDesc").value.trim();
  const contact = document.querySelector("#feedbackContact").value.trim();
  const ticket = `YX${Date.now().toString(36).toUpperCase()}`;
  const payload = {
    ticket,
    type: feedbackType,
    typeLabel: FEEDBACK_TYPE_LABELS[feedbackType],
    desc,
    contact,
    source: currentFeedbackSource,
    createdAt: new Date().toISOString(),
  };
  try {
    const history = readStore("yx_feedback_history", []);
    history.unshift(payload);
    writeStore("yx_feedback_history", history.slice(0, 50));
  } catch {
    // ignore storage errors in prototype
  }
  document.querySelector("#feedbackTicket").textContent = ticket;
  document.querySelector("#feedbackFormPanel").hidden = true;
  document.querySelector("#feedbackSuccessPanel").hidden = false;
  if (currentFeedbackSource === "rating-prompt") {
    const state = getRatingState();
    state.status = "feedback";
    setRatingState(state);
  }
}

paymentModal.addEventListener("click", (event) => { if (event.target === paymentModal) closePayment(); });
ratingModal.addEventListener("click", (event) => { if (event.target === ratingModal) dismissRatingPrompt(); });
surveyInviteModal.addEventListener("click", (event) => { if (event.target === surveyInviteModal) closeSurveyInvite(); });
ratingModal.addEventListener("touchend", (event) => {
  if (ratingModal.hidden) return;
  const dialog = ratingModal.querySelector(".rating-dialog");
  const touch = event.changedTouches?.[0];
  if (!dialog || !touch) return;
  const rect = dialog.getBoundingClientRect();
  const isCloseArea = touch.clientX >= rect.right - 68 && touch.clientX <= rect.right + 8
    && touch.clientY >= rect.top - 8 && touch.clientY <= rect.top + 68;
  if (!isCloseArea) return;
  event.preventDefault();
  event.stopPropagation();
  dismissRatingPrompt();
}, { capture: true, passive: false });
feedbackModal.addEventListener("click", (event) => { if (event.target === feedbackModal) closeFeedback(); });
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!feedbackModal.hidden) { closeFeedback(); return; }
  if (!surveyInviteModal.hidden) { closeSurveyInvite(); return; }
  if (!feedbackSurveyH5.hidden) { closeFeedbackSurveyH5(); return; }
  if (!surveyH5.hidden) { closeSurveyH5(); return; }
  if (!ratingModal.hidden) { dismissRatingPrompt(); return; }
  if (!paymentModal.hidden) { closePayment(); return; }
  if (!photoPermissionModal.hidden) { photoPermissionModal.hidden = true; return; }
  if (!permissionGuideModal.hidden) { permissionGuideModal.hidden = true; return; }
  if (!prototypeSettings.hidden) { prototypeSettings.hidden = true; return; }
});
document.querySelector("#confirmCancel").addEventListener("click", () => {
  if (!activeOrder || activeOrder.status !== "pending") return;
  activeOrder.status = "canceled"; activeOrder.statusText = "已取消";
  document.querySelector("#cancelModal").hidden = true; renderOrders();
  if (cancelFromList) showPage(ordersPage, "#orders"); else showOrderDetail(activeOrder);
});

profileEntry.addEventListener("click", () => showPage(homePage, "#home"));
document.querySelector("#backFromProfile").addEventListener("click", () => showPage(studyPage, "#study"));
const profileNicknameInput = document.querySelector("#profileNicknameInput");
const profileDisplayName = document.querySelector("#profileDisplayName");
const nicknameCounter = document.querySelector("#nicknameCounter");
let savedProfileNickname = window.localStorage.getItem("youxue-profile-nickname") || "Jackson";

function syncProfileNickname(value = savedProfileNickname) {
  profileDisplayName.textContent = value;
  profileNicknameInput.value = value;
  nicknameCounter.textContent = `${value.length}/12`;
}

document.querySelector("#profileEditEntry").addEventListener("click", () => {
  syncProfileNickname();
  showPage(profileEditPage, "#profile-edit");
  window.setTimeout(() => profileNicknameInput.focus({ preventScroll: true }), 160);
});
document.querySelector("#backFromProfileEdit").addEventListener("click", () => {
  syncProfileNickname();
  showPage(homePage, "#home");
});
profileNicknameInput.addEventListener("input", () => {
  nicknameCounter.textContent = `${profileNicknameInput.value.length}/12`;
});
document.querySelector("#saveProfileNickname").addEventListener("click", () => {
  const nextNickname = profileNicknameInput.value.trim();
  if (!nextNickname) {
    showToast("请输入昵称");
    profileNicknameInput.focus();
    return;
  }
  savedProfileNickname = nextNickname;
  window.localStorage.setItem("youxue-profile-nickname", savedProfileNickname);
  syncProfileNickname();
  showPage(homePage, "#home");
  showToast("昵称已保存");
});
document.querySelectorAll("[data-profile-gender]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-profile-gender]").forEach((item) => item.classList.toggle("is-selected", item === button));
}));
syncProfileNickname();
document.querySelector("#backToStudyFromCourses").addEventListener("click", () => showPage(studyPage, "#study"));
document.querySelector("#openRealWorldCourses").addEventListener("click", openRealWorldCourses);
document.querySelector("#backToCoursePlaza").addEventListener("click", () => showPage(courseSelectPage, "#courses"));
document.querySelector("#backToCourseSelect").addEventListener("click", () => showPage(courseSelectPage, "#courses"));
document.querySelector("#backToSmartFromReport").addEventListener("click", returnToSmartFromReport);
document.querySelector("#profileFeedbackEntry").addEventListener("click", () => openFeedbackSurveyH5("personal-center"));
document.querySelector("#studyPage .study-zones").addEventListener("click", (event) => {
  const card = event.target.closest("[data-study-card]");
  if (!card) return;
  const id = card.dataset.studyCard;
  if (id === "map") openCourseSelection();
  else showToast("该功能正在开发中，敬请期待");
});
let courseMapTouched = false;
openCourseMap.addEventListener("touchend", (event) => {
  event.preventDefault();
  event.stopPropagation();
  courseMapTouched = true;
  openCourseSelection();
  window.setTimeout(() => { courseMapTouched = false; }, 500);
}, { passive: false });
openCourseMap.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  if (courseMapTouched) return;
  openCourseSelection();
});
let activeCoursePlazaTab = "expert";
const coursePlazaLabels = {
  expert: "专家指导拔尖",
  sync: "校内学习同步",
  exam: "考试能力提升",
  quality: "校外素质拓展",
  reading: "绘本阅读",
};
document.querySelectorAll("[data-course-tab]").forEach((button) => button.addEventListener("click", () => {
  activeCoursePlazaTab = button.dataset.courseTab;
  document.querySelectorAll("[data-course-tab]").forEach((item) => item.classList.toggle("is-active", item === button));
  document.querySelectorAll("[data-course-card]").forEach((card) => {
    card.setAttribute("aria-label", activeCoursePlazaTab === "expert" ? "进入专家指导课程" : `查看${coursePlazaLabels[activeCoursePlazaTab]}课程`);
  });
  if (activeCoursePlazaTab !== "expert") showToast(`已切换至「${coursePlazaLabels[activeCoursePlazaTab]}」`);
}));
document.querySelectorAll("[data-course-card]").forEach((card) => card.addEventListener("click", () => {
  if (activeCoursePlazaTab === "expert") {
    window.openExpertJourney?.();
    return;
  }
  showToast(`「${coursePlazaLabels[activeCoursePlazaTab]}」课程即将开放`);
}));
document.querySelectorAll("[data-open-real-world-journey]").forEach((card) => card.addEventListener("click", () => {
  window.openRealWorldPreclass?.();
}));

const realWorldGradeButton = document.querySelector("#realWorldGradeChooser");
const realWorldGradeLabel = realWorldGradeButton?.querySelector("span");
const realWorldGradeMenu = document.querySelector("#realWorldGradeMenu");
if (realWorldGradeButton && realWorldGradeLabel && realWorldGradeMenu) {
  const closeRealWorldGradeMenu = () => {
    realWorldGradeMenu.hidden = true;
    realWorldGradeButton.setAttribute("aria-expanded", "false");
  };
  const setRealWorldGrade = (grade) => {
    realWorldGradeLabel.textContent = grade;
    realWorldGradeMenu.querySelectorAll("button").forEach((item) => {
      const selected = item.textContent.trim() === grade;
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-current", selected ? "true" : "false");
    });
  };
  setRealWorldGrade(realWorldGradeLabel.textContent.trim());
  realWorldGradeButton.addEventListener("click", () => {
    const open = realWorldGradeMenu.hidden;
    realWorldGradeMenu.hidden = !open;
    realWorldGradeButton.setAttribute("aria-expanded", String(open));
  });
  realWorldGradeMenu.querySelectorAll("button").forEach((item) => item.addEventListener("click", () => {
    setRealWorldGrade(item.textContent.trim());
    closeRealWorldGradeMenu();
  }));
  document.addEventListener("click", (event) => {
    if (!realWorldGradeMenu.hidden && !realWorldGradeMenu.contains(event.target) && !realWorldGradeButton.contains(event.target)) closeRealWorldGradeMenu();
  });
}
const courseGradeSelect = document.querySelector("#courseGradeSelect");
const courseGradeLabel = courseGradeSelect?.querySelector("span");
const courseGrades = ["学龄前", "一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];
courseGradeSelect?.addEventListener("click", () => {
  const currentIndex = courseGrades.indexOf(courseGradeLabel?.textContent || "二年级");
  const nextGrade = courseGrades[(currentIndex + 1) % courseGrades.length];
  if (courseGradeLabel) courseGradeLabel.textContent = nextGrade;
  showToast(`已切换至${nextGrade}`);
});
document.querySelector(".course-plaza-search input")?.addEventListener("input", (event) => {
  const hasKeyword = Boolean(event.target.value.trim());
  document.querySelectorAll("[data-course-card]").forEach((card, index) => { card.hidden = hasKeyword && index > 0; });
});
document.querySelectorAll(".grade-filter button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".grade-filter button").forEach((item) => item.classList.toggle("is-active", item === button));
}));
document.querySelector(".expert-course-search input").addEventListener("input", (event) => {
  const keyword = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".expert-course-grid article").forEach((card) => {
    card.hidden = Boolean(keyword) && !card.textContent.toLowerCase().includes(keyword);
  });
});
document.querySelector(".course-status-filter input").addEventListener("change", (event) => {
  document.querySelectorAll(".expert-course-grid article").forEach((card) => {
    card.hidden = event.target.checked && card.dataset.progress !== "active";
  });
});
document.querySelector("#smartPage .smart-zones").addEventListener("click", (event) => {
  if (event.target.closest(".smart-hotspot--contact")) {
    showToast("正在为你联系班主任…");
    return;
  }
});
const learningPlanDays = [...document.querySelectorAll("[data-plan-day]")];
const learningPlanModeButtons = [...document.querySelectorAll("[data-plan-mode]")];
const learningPlanStatus = document.querySelector("#learningPlanStatus");
const modifyLearningPlanButton = document.querySelector("#modifyLearningPlan");
const cancelLearningPlanButton = document.querySelector("#cancelLearningPlan");
const saveLearningPlanButton = document.querySelector("#saveLearningPlan");
const learningPlanEnabled = document.documentElement.dataset.learningPlan !== "off";
const initialLearningPlan = readStore("yx_learning_plan", null);
let hasSavedLearningPlan = Boolean(initialLearningPlan?.days?.length === 3);
let savedLearningPlanDays = [...(initialLearningPlan?.days || [])];
let savedLearningPlanMode = initialLearningPlan?.mode === "paused" ? "paused" : "active";
let selectedLearningPlanDays = new Set(savedLearningPlanDays);
let learningPlanMode = savedLearningPlanMode;
let learningPlanEditMode = false;
let smartSystemVersion = "legacy";
let forcePlanSetupActive = false;
let planCalendarCursor = new Date(2026, 10, 1);
let planCalendarReturnPage = learningPlanPage;
const smartSystemWeekStarts = ["2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16", "2026-11-23", "2026-11-30"];
const smartSystemWeekDates = ["2026.10.26-2026.11.01", "2026.11.02-2026.11.08", "2026.11.09-2026.11.15", "2026.11.16-2026.11.22", "2026.11.23-2026.11.29", "2026.11.30-2026.12.06"];
const baseWeekSlides = [...smartSystemWeekSlider.querySelectorAll("img")];
smartSystemWeekSlider.innerHTML = smartSystemWeekDates.map((range, index) => {
  const src = index === 1 ? baseWeekSlides[0].src : baseWeekSlides[Math.min(1, baseWeekSlides.length - 1)].src;
  return `<img src="${src}" alt="计划课程，${range.replace("-", "至")}" draggable="false" data-plan-week="${smartSystemWeekStarts[index]}" />`;
}).join("");
const smartSystemPlanDate = document.querySelector("#smartSystemPlanDate");

function updateSmartSystemPlanDate(weekIndex = 0) {
  const safeIndex = Math.max(0, Math.min(smartSystemWeekDates.length - 1, weekIndex));
  smartSystemPlanDate.textContent = smartSystemWeekDates[safeIndex];
  document.querySelector("#openPlanCalendar").setAttribute("aria-label", `${smartSystemWeekDates[safeIndex]}，查看全部日历`);
}

function shouldForceLearningPlanSetup() {
  // 原型默认模拟：已付费、已完成定级、已完成体验课、后台已开启学习计划。
  return learningPlanEnabled && !hasSavedLearningPlan;
}

function maybeOpenForcePlanModal() {
  if (smartPage.hidden || !shouldForceLearningPlanSetup()) return;
  forcePlanSetupActive = true;
  forcePlanModal.hidden = false;
  forcePlanStartButton.focus({ preventScroll: true });
}

function closeForcePlanModal() {
  forcePlanModal.hidden = true;
}

function renderPlanCalendar() {
  const year = planCalendarCursor.getFullYear();
  const month = planCalendarCursor.getMonth();
  const monthLabel = document.querySelector("#planCalendarMonth");
  const grid = document.querySelector("#planCalendarGrid");
  const summary = document.querySelector("#planCalendarSummary");
  monthLabel.textContent = `${year}年${month + 1}月`;
  const firstDay = new Date(year, month, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - mondayOffset);
  const plannedWeekdays = new Set(hasSavedLearningPlan ? savedLearningPlanDays : [...selectedLearningPlanDays]);
  const weekdayNames = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  let planCount = 0;
  grid.innerHTML = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const inMonth = date.getMonth() === month;
    const hasPlan = inMonth && plannedWeekdays.has(weekdayNames[date.getDay()]);
    const isToday = date.getFullYear() === 2026 && date.getMonth() === 10 && date.getDate() === 30;
    if (hasPlan) planCount += 1;
    const classes = ["plan-calendar-day", inMonth ? "" : "is-outside", hasPlan ? "has-plan" : "", isToday ? "is-today" : ""].filter(Boolean).join(" ");
    const fullDate = `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    if (hasPlan) return `<button class="${classes}" type="button" role="gridcell" data-plan-date="${dateKey}" aria-label="${fullDate}，计划上课日${isToday ? "，今天" : ""}">${date.getDate()}</button>`;
    return `<div class="${classes}" role="gridcell" aria-label="${fullDate}${isToday ? "，今天" : ""}">${date.getDate()}</div>`;
  }).join("");
  summary.textContent = `本月 ${planCount} 个计划日`;
}

function mondayKeyForDate(dateKey) {
  const date = new Date(`${dateKey}T12:00:00`);
  const offset = (date.getDay() + 6) % 7;
  date.setDate(date.getDate() - offset);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function openPlannedCourseAtDate(dateKey) {
  const weekStart = mondayKeyForDate(dateKey);
  const weekIndex = smartSystemWeekStarts.indexOf(weekStart);
  if (weekIndex < 0) {
    showToast("该计划日暂无课程安排");
    return;
  }
  setSmartSystemVersion("planned");
  showPage(smartSystemPage, "#smart-system");
  requestAnimationFrame(() => {
    const pageWidth = smartSystemWeekSlider.clientWidth || 1;
    smartSystemWeekSlider.scrollTo({ left: weekIndex * pageWidth, behavior: "smooth" });
    updateSmartSystemPlanDate(weekIndex);
    smartSystemPage.dataset.focusPlanDate = dateKey;
    smartSystemPage.classList.remove("is-calendar-located");
    requestAnimationFrame(() => smartSystemPage.classList.add("is-calendar-located"));
    window.setTimeout(() => smartSystemPage.classList.remove("is-calendar-located"), 1200);
    const date = new Date(`${dateKey}T12:00:00`);
    showToast(`已定位到${date.getMonth() + 1}月${date.getDate()}日课程`);
  });
}

function openPlanCalendar(returnPage = learningPlanPage) {
  planCalendarReturnPage = returnPage;
  planCalendarCursor = new Date(2026, 10, 1);
  renderPlanCalendar();
  showPage(planCalendarPage, "#plan-calendar");
}

function renderLearningPlan() {
  learningPlanDays.forEach((button) => {
    button.setAttribute("aria-pressed", String(selectedLearningPlanDays.has(button.dataset.planDay)));
  });
  learningPlanModeButtons.forEach((button) => {
    const active = button.dataset.planMode === learningPlanMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const remaining = Math.max(0, 3 - selectedLearningPlanDays.size);
  learningPlanStatus.textContent = remaining ? `还需选择${remaining}个时间` : `已选择：${[...selectedLearningPlanDays].join("、")}`;
  learningPlanPage.classList.toggle("is-editing", learningPlanEditMode);
  learningPlanDays.forEach((button) => { button.disabled = !learningPlanEditMode; });
  learningPlanModeButtons.forEach((button) => { button.disabled = !learningPlanEditMode; });
  modifyLearningPlanButton.hidden = learningPlanEditMode;
  cancelLearningPlanButton.hidden = !learningPlanEditMode;
  saveLearningPlanButton.hidden = !learningPlanEditMode;
  saveLearningPlanButton.disabled = selectedLearningPlanDays.size !== 3;
}

function resetLearningPlanDraft() {
  selectedLearningPlanDays = new Set(savedLearningPlanDays);
  learningPlanMode = savedLearningPlanMode;
}

function openLearningPlan(forceEdit = false) {
  learningPlanEditMode = forceEdit || !hasSavedLearningPlan;
  if (!hasSavedLearningPlan) {
    savedLearningPlanDays = [];
    savedLearningPlanMode = "active";
  }
  resetLearningPlanDraft();
  renderLearningPlan();
  showPage(learningPlanPage, "#learning-plan");
}

forcePlanStartButton.addEventListener("click", () => {
  closeForcePlanModal();
  openLearningPlan(true);
});
document.querySelector("#openPlanCalendar").addEventListener("click", () => openPlanCalendar(smartSystemPage));
document.querySelector("#planCalendarGrid").addEventListener("click", (event) => {
  const planDay = event.target.closest("[data-plan-date]");
  if (!planDay) return;
  openPlannedCourseAtDate(planDay.dataset.planDate);
});
document.querySelector("#backFromPlanCalendar").addEventListener("click", () => {
  const returnToSystem = planCalendarReturnPage === smartSystemPage;
  showPage(planCalendarReturnPage, returnToSystem ? "#smart-system" : "#learning-plan");
});
document.querySelector("#planCalendarPrev").addEventListener("click", () => {
  planCalendarCursor = new Date(planCalendarCursor.getFullYear(), planCalendarCursor.getMonth() - 1, 1);
  renderPlanCalendar();
});
document.querySelector("#planCalendarNext").addEventListener("click", () => {
  planCalendarCursor = new Date(planCalendarCursor.getFullYear(), planCalendarCursor.getMonth() + 1, 1);
  renderPlanCalendar();
});

function setSmartSystemVersion(version) {
  if (!learningPlanEnabled && version === "planned") version = "legacy";
  smartSystemVersion = ["planned", "fixed"].includes(version) ? version : "legacy";
  const isPlanned = smartSystemVersion === "planned";
  const isFixed = smartSystemVersion === "fixed";
  smartSystemArtwork.src = "assets/smart-system-course.webp";
  smartSystemArtwork.alt = "双师智学系统课程列表";
  smartSystemPage.classList.toggle("is-planned", isPlanned);
  smartSystemPage.classList.toggle("is-fixed", isFixed);
  if (isPlanned) {
    const defaultWeekIndex = 1;
    smartSystemWeekSlider.scrollTo({ left: defaultWeekIndex * (smartSystemWeekSlider.clientWidth || 1), behavior: "instant" });
    updateSmartSystemPlanDate(defaultWeekIndex);
  }
  if (isFixed) requestAnimationFrame(() => focusFixedCourse(resolveFixedAnchor(), false));
  document.querySelectorAll("[data-system-version]").forEach((button) => {
    const active = button.dataset.systemVersion === smartSystemVersion;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}
document.querySelectorAll("[data-system-version]").forEach((button) => button.addEventListener("click", () => setSmartSystemVersion(button.dataset.systemVersion)));

const fixedCourseTrack = document.querySelector("#fixedCourseTrack");
const fixedCourseCarousel = document.querySelector("#fixedCourseCarousel");
const fixedDirectory = document.querySelector("#fixedCourseDirectory");
const fixedDirectoryList = document.querySelector("#fixedDirectoryList");
const fixedAnchorTip = document.querySelector("#fixedAnchorTip");
const fixedLCsPerLevel = 20;
const fixedLessonsPerLC = 5;
// LC 仅按 Unit 内位置展示；课程定位仍使用 Level 内的 LC 序号。
function fixedLCLabel(lc) {
  return lc % 2 === 1 ? "LC01" : "LC02";
}
// 展示序号跨 LC、Unit 和 Level 连续；定位和学习状态仍使用 LC 内课序。
function fixedLessonNumber(level, lc, lesson) {
  return ((level - 1) * fixedLCsPerLevel + lc - 1) * fixedLessonsPerLC + lesson;
}
const fixedLessonStatuses = Array.from({ length: fixedLCsPerLevel }, (_, lcIndex) => Array.from({ length: fixedLessonsPerLC }, (_, lessonIndex) => {
  const lc = lcIndex + 1;
  const lesson = lessonIndex + 1;
  if (lc < 13) return "completed";
  if (lc === 13 && lesson <= 3) return "completed";
  if ((lc === 13 && lesson === 4) || (lc === 14 && lesson === 1)) return "ongoing";
  if (lc <= 14) return "pending";
  return "locked";
}));
// 原型示例：只有本期扣课失败的 LC 显示课时不足，后续 LC 仍等待扣课。
const fixedInsufficientCredit = { level: 1, lc: 15 };
const fixedActivityOrder = { "13-4": 1, "14-1": 2 };
const fixedConsumptionLaunchAt = new Date("2026-12-01T00:00:00+08:00");
const fixedConsumptionPackageIds = new Set(["YX_FIXED_2026"]);

function isFixedConsumptionEligible({ packageId, orderedAt }) {
  return fixedConsumptionPackageIds.has(packageId) && new Date(orderedAt) >= fixedConsumptionLaunchAt;
}
function nextWeekdayInFollowingWeek(firstClassAt, targetWeekday) {
  const date = new Date(firstClassAt);
  const currentDay = date.getDay() || 7;
  const daysUntilFollowingMonday = 8 - currentDay;
  date.setDate(date.getDate() + daysUntilFollowingMonday + targetWeekday - 1);
  date.setHours(0, 0, 0, 0);
  return date;
}
function getFixedConsumptionSchedule(firstClassAt) {
  const firstClass = new Date(firstClassAt);
  const firstDeductionAt = new Date(firstClass.getTime() + 5 * 60 * 1000);
  const weekday = firstClass.getDay() || 7;
  const secondDeductionAt = nextWeekdayInFollowingWeek(firstClass, weekday <= 4 ? 1 : 3);
  return { firstDeductionAt, secondDeductionAt, recurringWeekday: 1 };
}

function fixedCourseId(lc, lesson) { return `${lc}-${lesson}`; }
function fixedStatusLabel(status) { return ({ completed: "已完成", ongoing: "进行中", pending: "待开始", locked: "未解锁" })[status]; }
function resolveFixedAnchor() {
  const all = fixedLessonStatuses.flatMap((lessons, lcIndex) => lessons.map((status, lessonIndex) => ({ lc: lcIndex + 1, lesson: lessonIndex + 1, status })));
  const ongoing = all.filter((item) => item.status === "ongoing").sort((a, b) => fixedActivityOrder[fixedCourseId(b.lc, b.lesson)] - fixedActivityOrder[fixedCourseId(a.lc, a.lesson)]);
  if (ongoing.length) return ongoing[0];
  return all.find((item) => item.status === "pending") || all.at(-1);
}
function renderFixedCourses() {
  fixedCourseTrack.innerHTML = fixedLessonStatuses.flatMap((lessons, lcIndex) => lessons.map((status, lessonIndex) => {
    const lc = lcIndex + 1;
    const lesson = lessonIndex + 1;
    const action = status === "completed" ? "查看报告" : status === "ongoing" ? "继续学习" : status === "pending" ? "开始学习" : "尚未解锁";
    return `<article class="fixed-course-card ${status === "locked" ? "is-locked" : ""}" data-fixed-course="${lc}-${lesson}" data-status="${status}">
      <span class="sr-only">Unit ${Math.ceil(lc / 2)} ${fixedLCLabel(lc)} Lesson ${fixedLessonNumber(1, lc, lesson)}，${fixedStatusLabel(status)}</span>
      <button class="fixed-course-action" type="button" aria-label="${action}：Unit ${Math.ceil(lc / 2)} ${fixedLCLabel(lc)} Lesson ${fixedLessonNumber(1, lc, lesson)}" ${status === "locked" ? "disabled" : ""}></button>
    </article>`;
  })).join("");
}
function renderFixedDirectory() {
  const anchor = resolveFixedAnchor();
  const renderLevelUnits = (level, statuses) => Array.from({ length: 10 }, (_, unitIndex) => {
    const unit = unitIndex + 1;
    const lcStart = unitIndex * 2;
    const lcRows = statuses.slice(lcStart, lcStart + 2);
    const locked = lcRows.every((lessons) => lessons.every((status) => status === "locked"));
    const isCurrentUnit = level === 1 && unit === Math.ceil(anchor.lc / 2);
    const unlockedLc = lcRows.filter((lessons) => lessons.some((status) => status !== "locked")).length;
    const lessonCount = lcRows.flat().filter((status) => status !== "locked").length;
    const lcMarkup = lcRows.map((lessons, offset) => {
      const lc = lcStart + offset + 1;
      const lcLocked = lessons.every((status) => status === "locked");
      const insufficient = lcLocked && level === fixedInsufficientCredit.level && lc === fixedInsufficientCredit.lc;
      const completed = lessons.filter((status) => status === "completed").length;
      const isOpen = level === 1 && lc === anchor.lc;
      const label = insufficient ? "课时不足，暂未解锁新课程" : lcLocked ? "未解锁" : completed === 5 ? "已完成" : "已解锁";
      const detail = insufficient ? "补足课时并扣课成功后解锁" : lcLocked ? "等待扣课时解锁" : `${completed}/5 Lesson 已完成`;
      return `<section class="fixed-lc-group ${lcLocked ? "is-locked" : ""} ${insufficient ? "is-insufficient" : ""} ${isOpen ? "is-open" : ""}" data-fixed-lc="${lc}">
        <button class="fixed-lc-toggle" type="button" aria-expanded="${isOpen}"><b>${fixedLCLabel(lc)}</b><span><strong>${label}</strong><small>${detail}</small></span><i>›</i></button>
        <div class="fixed-lesson-list">${lessons.map((status, lessonIndex) => `<button class="fixed-lesson-item ${level === 1 && lc === anchor.lc && lessonIndex + 1 === anchor.lesson ? "is-anchor" : ""}" type="button" data-fixed-target="${level}-${lc}-${lessonIndex + 1}" data-status="${status}" ${status === "locked" ? "disabled" : ""}><span>Lesson ${fixedLessonNumber(level, lc, lessonIndex + 1)}</span><em>${fixedStatusLabel(status)}</em></button>`).join("")}</div>
      </section>`;
    }).join("");
    return `<section class="fixed-unit-group ${locked ? "is-locked" : ""} ${isCurrentUnit ? "is-open is-current" : ""}" data-fixed-unit="${unit}">
      <button class="fixed-unit-toggle" type="button" aria-expanded="${isCurrentUnit}"><span><b>Unit ${unit}</b></span><strong>${locked ? "未解锁" : `${unlockedLc}/2 LC · ${lessonCount}/10 Lesson`}</strong><i>›</i></button>
      <div class="fixed-unit-content">${lcMarkup}</div>
    </section>`;
  }).join("");
  const lockedStatuses = Array.from({ length: fixedLCsPerLevel }, () => Array(fixedLessonsPerLC).fill("locked"));
  const levels = Array.from({ length: 7 }, (_, index) => index === 0
    ? { level: 1, status: "学习中", progress: 70, statuses: fixedLessonStatuses, open: true }
    : { level: index + 1, status: "待解锁", progress: 0, statuses: lockedStatuses, open: false });
  fixedDirectoryList.innerHTML = levels.map(({ level, status, progress, statuses, open }) => `<section class="fixed-level-group ${open ? "is-open is-current" : ""}" data-fixed-level="${level}">
    <button class="fixed-level-heading" type="button" aria-expanded="${open}"><span><b>Level ${level}</b><small>10 Unit · 20 LC · 100 Lesson</small></span><span class="fixed-level-progress"><i><em style="width:${progress}%"></em></i><small>${status} · ${progress}%</small></span><strong>${progress ? `已解锁 ${progress}%` : "尚未解锁"}</strong><u>›</u></button>
    <div class="fixed-level-content">${renderLevelUnits(level, statuses)}</div>
  </section>`).join("");
}
function focusFixedCourse(item, smooth = true) {
  if (!item) return;
  const id = fixedCourseId(item.lc, item.lesson);
  const target = fixedCourseTrack.querySelector(`[data-fixed-course="${id}"]`);
  if (target) {
    fixedCourseTrack.querySelectorAll(".fixed-course-card").forEach((card) => card.classList.toggle("is-anchor", card === target));
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto", inline: "center", block: "nearest" });
  }
}
renderFixedCourses();
renderFixedDirectory();
document.querySelector("#openFixedCourseDirectory").addEventListener("click", () => { renderFixedDirectory(); fixedDirectory.hidden = false; });
document.querySelector("#closeFixedCourseDirectory").addEventListener("click", () => { fixedDirectory.hidden = true; });
fixedDirectory.querySelector(".fixed-directory-backdrop").addEventListener("click", () => { fixedDirectory.hidden = true; });
document.querySelector("#toggleFixedProgressSummary").addEventListener("click", (event) => {
  const summary = document.querySelector("#fixedProgressSummary");
  summary.classList.toggle("is-collapsed");
  event.currentTarget.setAttribute("aria-expanded", String(!summary.classList.contains("is-collapsed")));
});
fixedDirectoryList.addEventListener("click", (event) => {
  const levelToggle = event.target.closest(".fixed-level-heading");
  if (levelToggle) {
    const group = levelToggle.closest(".fixed-level-group");
    group.classList.toggle("is-open");
    levelToggle.setAttribute("aria-expanded", String(group.classList.contains("is-open")));
    return;
  }
  const unitToggle = event.target.closest(".fixed-unit-toggle");
  if (unitToggle) {
    const group = unitToggle.closest(".fixed-unit-group");
    group.classList.toggle("is-open");
    unitToggle.setAttribute("aria-expanded", String(group.classList.contains("is-open")));
    return;
  }
  const toggle = event.target.closest(".fixed-lc-toggle");
  if (toggle) {
    const group = toggle.closest(".fixed-lc-group");
    group.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(group.classList.contains("is-open")));
    return;
  }
  const lesson = event.target.closest("[data-fixed-target]");
  if (!lesson || lesson.disabled) return;
  const [level, lc, lessonNo] = lesson.dataset.fixedTarget.split("-").map(Number);
  if (level !== 1) return;
  focusFixedCourse({ lc, lesson: lessonNo, status: fixedLessonStatuses[lc - 1][lessonNo - 1] });
  fixedDirectory.hidden = true;
});
fixedCourseTrack.addEventListener("click", (event) => {
  const action = event.target.closest(".fixed-course-action");
  if (!action || action.disabled) return;
  showToast(action.getAttribute("aria-label"));
});
window.fixedConsumptionPrototype = { isFixedConsumptionEligible, getFixedConsumptionSchedule, resolveFixedAnchor };

let systemWeekPointerId = null;
let systemWeekStartX = 0;
let systemWeekStartScroll = 0;
smartSystemWeekSlider.addEventListener("pointerdown", (event) => {
  systemWeekPointerId = event.pointerId;
  systemWeekStartX = event.clientX;
  systemWeekStartScroll = smartSystemWeekSlider.scrollLeft;
  smartSystemWeekSlider.classList.add("is-dragging");
  smartSystemWeekSlider.setPointerCapture(event.pointerId);
});
smartSystemWeekSlider.addEventListener("pointermove", (event) => {
  if (event.pointerId !== systemWeekPointerId) return;
  smartSystemWeekSlider.scrollLeft = systemWeekStartScroll + systemWeekStartX - event.clientX;
});
function finishSystemWeekSwipe(event) {
  if (event.pointerId !== systemWeekPointerId) return;
  const pageWidth = smartSystemWeekSlider.clientWidth;
  const targetWeek = Math.round(smartSystemWeekSlider.scrollLeft / pageWidth);
  smartSystemWeekSlider.classList.remove("is-dragging");
  smartSystemWeekSlider.scrollTo({ left: targetWeek * pageWidth, behavior: "smooth" });
  updateSmartSystemPlanDate(targetWeek);
  systemWeekPointerId = null;
}
smartSystemWeekSlider.addEventListener("pointerup", finishSystemWeekSwipe);
smartSystemWeekSlider.addEventListener("pointercancel", finishSystemWeekSwipe);
smartSystemWeekSlider.addEventListener("scroll", () => {
  const pageWidth = smartSystemWeekSlider.clientWidth || 1;
  updateSmartSystemPlanDate(Math.round(smartSystemWeekSlider.scrollLeft / pageWidth));
}, { passive: true });

const smartCardSlider = document.querySelector(".smart-card-slider");
if (!learningPlanEnabled) {
  smartCardSlider.prepend(smartCardSlider.querySelector('[data-smart-slide="system"]'));
  smartCardSlider.setAttribute("aria-label", "双师智学课程卡片");
  const group = smartCardSlider.querySelector(".smart-card-group");
  const strip = group.querySelector("img");
  const trial = group.querySelector('[data-smart-slide="trial"]');
  const assessment = group.querySelector('[data-smart-slide="assessment"]');
  // 复用同一张拼图，让卡片、点击区域和键盘焦点顺序一致。
  strip.alt = "";
  group.prepend(trial);
  trial.append(strip);
  assessment.append(strip.cloneNode());
}
let smartSliderPointerId = null;
let smartSliderStartX = 0;
let smartSliderStartScroll = 0;
let smartSliderWasDragged = false;
let smartSliderPressedSlide = null;
smartCardSlider.addEventListener("pointerdown", (event) => {
  smartSliderPointerId = event.pointerId;
  smartSliderStartX = event.clientX;
  smartSliderStartScroll = smartCardSlider.scrollLeft;
  smartSliderWasDragged = false;
  smartSliderPressedSlide = event.target.closest("[data-smart-slide]");
  smartCardSlider.classList.add("is-dragging");
  smartCardSlider.setPointerCapture?.(event.pointerId);
});
smartCardSlider.addEventListener("pointermove", (event) => {
  if (event.pointerId !== smartSliderPointerId) return;
  const distance = event.clientX - smartSliderStartX;
  if (Math.abs(distance) > 8) smartSliderWasDragged = true;
  if (!smartSliderWasDragged) return;
  event.preventDefault();
  smartCardSlider.scrollLeft = smartSliderStartScroll - distance;
});
function finishSmartSliderDrag(event) {
  if (event.pointerId !== smartSliderPointerId) return;
  smartCardSlider.releasePointerCapture?.(event.pointerId);
  smartSliderPointerId = null;
  smartCardSlider.classList.remove("is-dragging");
  if (!smartSliderWasDragged) {
    const slide = smartSliderPressedSlide;
    smartSliderPressedSlide = null;
    if (slide?.dataset.smartSlide === "assessment") openCourseReport();
    if (slide?.dataset.smartSlide === "trial") showToast("正在进入体验课程…");
    if (slide?.dataset.smartSlide === "plan") openLearningPlan();
    if (slide?.dataset.smartSlide === "system") {
      if (shouldForceLearningPlanSetup()) maybeOpenForcePlanModal();
      else showPage(smartSystemPage, "#smart-system");
    }
    return;
  }
  smartSliderPressedSlide = null;
  const maxScroll = smartCardSlider.scrollWidth - smartCardSlider.clientWidth;
  const destination = smartCardSlider.scrollLeft > maxScroll / 2 ? maxScroll : 0;
  smartCardSlider.scrollTo({ left: destination, behavior: "smooth" });
}
smartCardSlider.addEventListener("pointerup", finishSmartSliderDrag);
smartCardSlider.addEventListener("pointercancel", finishSmartSliderDrag);
smartCardSlider.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  smartSliderWasDragged = false;
}, true);
smartCardSlider.querySelectorAll("[data-smart-slide]").forEach((slide) => slide.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (slide.dataset.smartSlide === "assessment") openCourseReport();
  else if (slide.dataset.smartSlide === "trial") showToast("正在进入体验课程…");
  else if (slide.dataset.smartSlide === "plan") openLearningPlan();
  else if (shouldForceLearningPlanSetup()) maybeOpenForcePlanModal();
  else showPage(smartSystemPage, "#smart-system");
}));
document.querySelector("#backFromLearningPlan").addEventListener("click", () => {
  if (learningPlanEditMode) resetLearningPlanDraft();
  learningPlanEditMode = false;
  renderLearningPlan();
  showPage(smartPage, "#smart");
});
learningPlanDays.forEach((button) => button.addEventListener("click", () => {
  if (!learningPlanEditMode) return;
  const day = button.dataset.planDay;
  if (selectedLearningPlanDays.has(day)) selectedLearningPlanDays.delete(day);
  else if (selectedLearningPlanDays.size >= 3) {
    showToast("每周必须选择3个上课时间，请先取消一个已选时间");
    return;
  } else selectedLearningPlanDays.add(day);
  renderLearningPlan();
}));
learningPlanModeButtons.forEach((button) => button.addEventListener("click", () => {
  if (!learningPlanEditMode) return;
  if (button.dataset.planMode === "active" && selectedLearningPlanDays.size !== 3) {
    showToast("开启学习计划前，请先选择3个上课时间");
    return;
  }
  learningPlanMode = button.dataset.planMode;
  renderLearningPlan();
}));
modifyLearningPlanButton.addEventListener("click", () => {
  learningPlanEditMode = true;
  renderLearningPlan();
  showToast("已进入修改模式，请选择3个上课时间");
});
cancelLearningPlanButton.addEventListener("click", () => {
  resetLearningPlanDraft();
  learningPlanEditMode = false;
  renderLearningPlan();
  showToast("已取消本次修改");
});
saveLearningPlanButton.addEventListener("click", () => {
  if (selectedLearningPlanDays.size !== 3) {
    showToast("请先选择3个上课时间");
    return;
  }
  if (forcePlanSetupActive && learningPlanMode !== "active") {
    showToast("首次设置学习计划时，请先选择开启");
    return;
  }
  savedLearningPlanDays = [...selectedLearningPlanDays];
  savedLearningPlanMode = learningPlanMode;
  writeStore("yx_learning_plan", { days: savedLearningPlanDays, mode: savedLearningPlanMode });
  hasSavedLearningPlan = true;
  forcePlanSetupActive = false;
  closeForcePlanModal();
  learningPlanEditMode = false;
  renderLearningPlan();
  setSmartSystemVersion("planned");
  showToast(savedLearningPlanMode === "active" ? "学习计划已保存并开启" : "学习计划已保存，当前为暂停状态");
});
document.querySelector("#backFromSmartSystem").addEventListener("click", () => showPage(smartPage, "#smart"));
document.querySelector("#openFmFromSmartSystem").addEventListener("click", () => document.querySelector("#openFm")?.click());
document.querySelector(".smart-system-record").addEventListener("click", () => showToast("学习记录功能保持不变"));
document.querySelector(".smart-system-settings").addEventListener("click", () => showToast("设置功能保持不变"));
document.querySelector(".smart-system-learn").addEventListener("click", () => showToast("正在进入 Unit 12 Lesson 12…"));
renderLearningPlan();
renderPlanCalendar();
setSmartSystemVersion("legacy");
document.querySelector(".extension-profile-entry").addEventListener("click", () => showPage(homePage, "#home"));
document.querySelectorAll(".extension-course-zones button").forEach((button) => button.addEventListener("click", () => {
  showToast(`「${button.getAttribute("aria-label")}」课程即将开放`);
}));
// Capture report-area clicks before any course-card survey handler can run.
document.addEventListener("click", (event) => {
  if (smartPage.hidden) return;
  const reportButton = document.querySelector("#smartPage [data-course-report]");
  const rect = reportButton?.getBoundingClientRect();
  if (!rect) return;
  const x = event.clientX;
  const y = event.clientY;
  const inReportArea = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  if (!inReportArea) return;

  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
  openCourseReport();
}, true);

document.querySelector("#smartPage .smart-carousel").addEventListener("click", (event) => {
  const reportButton = document.querySelector("#smartPage [data-course-report]");
  const reportRect = reportButton?.getBoundingClientRect();
  const x = event.clientX;
  const y = event.clientY;
  const hitReportArea = reportRect && x >= reportRect.left && x <= reportRect.right && y >= reportRect.top && y <= reportRect.bottom;
  const clickedReport = event.target.closest("[data-course-report]");

  // Give the report entry priority over overlapping course survey hotspots.
  if (clickedReport || hitReportArea) {
    event.preventDefault();
    event.stopPropagation();
    openCourseReport();
    return;
  }

  const courseCard = event.target.closest("[data-course-survey]");
  if (courseCard) openSurveyInvite();
});

let _touched = false;
document.addEventListener("touchend", (event) => {
  const el = event.target.closest(
    ".study-hotspot, .smart-hotspot, .course-report-back, .study-avatar, .icon-button, .logout-button, .lesson-card, .lesson-count, #lessonEntry, #orderEntry, .feedback-entry, .rating-close, .feedback-close, .payment-close"
  );
  if (!el) return;
  event.preventDefault();
  if (_touched) return;
  _touched = true;
  el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  setTimeout(() => { _touched = false; }, 800);
}, { passive: false });

document.querySelectorAll(".nav-hotspot").forEach((button) => {
  let handledByTouch = false;

  button.addEventListener("touchend", (event) => {
    event.preventDefault();
    event.stopPropagation();
    handledByTouch = true;
    navTo(button.dataset.tab);
    window.setTimeout(() => { handledByTouch = false; }, 500);
  }, { passive: false });

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (handledByTouch) {
      handledByTouch = false;
      return;
    }
    navTo(button.dataset.tab);
  });
});

[vipMembershipTab, vipCoinTab].forEach((button) => {
  let handledByTouch = false;

  button.addEventListener("touchend", (event) => {
    event.preventDefault();
    event.stopPropagation();
    handledByTouch = true;
    showVipPlan(button === vipCoinTab ? "coin" : "membership");
    window.setTimeout(() => { handledByTouch = false; }, 500);
  }, { passive: false });

  button.addEventListener("click", () => {
    if (handledByTouch) return;
    showVipPlan(button === vipCoinTab ? "coin" : "membership");
  });
});

const closeRatingButton = document.querySelector("#closeRating");
closeRatingButton.addEventListener("touchstart", (event) => {
  event.preventDefault();
  event.stopPropagation();
  dismissRatingPrompt();
}, { passive: false });
closeRatingButton.addEventListener("touchend", (event) => {
  event.preventDefault();
  event.stopPropagation();
  if (ratingModal.hidden) return;
  dismissRatingPrompt();
}, { passive: false });
closeRatingButton.addEventListener("click", (event) => {
  event.stopPropagation();
  if (ratingModal.hidden) return;
  dismissRatingPrompt();
});
document.querySelectorAll("[data-rating]").forEach((button) => button.addEventListener("click", () => {
  const rating = button.dataset.rating;
  if (rating === "positive") {
    keepRatingOnSmartPage();
    document.querySelectorAll("[data-star]").forEach((star) => { star.textContent = "☆"; star.classList.remove("is-selected"); });
    document.querySelector("#ratingStarCopy").textContent = "尚未评分";
    document.querySelector("#submitAppStoreRating").hidden = true;
    setRatingStep("praise");
  }
  else if (rating === "negative") openFeedbackSurveyH5("rating-prompt");
  else dismissRatingPrompt();
}));
document.querySelectorAll("[data-star]").forEach((button) => button.addEventListener("click", () => {
  keepRatingOnSmartPage();
  const score = Number(button.dataset.star);
  document.querySelectorAll("[data-star]").forEach((star) => {
    const selected = Number(star.dataset.star) <= score;
    star.textContent = selected ? "★" : "☆";
    star.classList.toggle("is-selected", selected);
  });
  document.querySelector("#ratingStarCopy").textContent = `已选择 ${score} 星，感谢你的好评！`;
  document.querySelector("#submitAppStoreRating").hidden = false;
  const state = getRatingState();
  state.status = "rated";
  setRatingState(state);
}));
document.querySelector("#submitAppStoreRating").addEventListener("click", () => {
  closeRatingPrompt();
  showToast("已提交好评，感谢你的支持！");
});
document.querySelector("#skipAppStore").addEventListener("click", dismissRatingPrompt);
document.querySelector("#closeSurveyInvite").addEventListener("click", closeSurveyInvite);
document.querySelector("#openSurveyH5").addEventListener("click", openSurveyH5);
document.querySelector("#closeSurveyH5").addEventListener("click", closeSurveyH5);
document.querySelectorAll("[data-survey-choice]").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("[data-survey-choice]").forEach((choice) => choice.classList.toggle("is-selected", choice === button));
}));
document.querySelector("#submitSurvey").addEventListener("click", () => {
  const selected = document.querySelector("[data-survey-choice].is-selected");
  if (!selected) { showToast("请选择满意度后再提交"); return; }
  surveyH5.scrollTop = 0;
  document.querySelector("#surveyComplete").hidden = false;
  document.querySelector("#submitSurvey").hidden = true;
  const state = getRatingState();
  state.status = "feedback";
  setRatingState(state);
});
document.querySelector("#finishSurvey").addEventListener("click", closeSurveyH5);
document.querySelector("#closeFeedbackSurveyH5").addEventListener("click", closeFeedbackSurveyH5);
let feedbackPhotoPermission = "unknown";
document.querySelector("#addFeedbackScreenshot").addEventListener("click", () => {
  if (feedbackPhotoPermission === "allowed") {
    document.querySelector("#feedbackScreenshotInput").click();
    return;
  }
  document.querySelector("#feedbackPhotoPermissionModal").hidden = false;
});
document.querySelector("#allowFeedbackPhotoPermission").addEventListener("click", () => {
  feedbackPhotoPermission = "allowed";
  document.querySelector("#feedbackPhotoPermissionModal").hidden = true;
  document.querySelector("#feedbackScreenshotInput").click();
});
document.querySelector("#denyFeedbackPhotoPermission").addEventListener("click", () => {
  feedbackPhotoPermission = "denied";
  document.querySelector("#feedbackPhotoPermissionModal").hidden = true;
});
document.querySelector("#feedbackPhotoPermissionModal").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.hidden = true;
});
document.querySelector("#feedbackScreenshotInput").addEventListener("change", (event) => {
  const remaining = 3 - feedbackScreenshotUrls.length;
  Array.from(event.target.files).filter((file) => file.type.startsWith("image/")).slice(0, remaining).forEach((file) => {
    feedbackScreenshotUrls.push(URL.createObjectURL(file));
  });
  event.target.value = "";
  renderFeedbackScreenshots();
});
document.querySelectorAll("#feedbackSurveyOptions button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll("#feedbackSurveyOptions button").forEach((item) => item.classList.toggle("is-selected", item === button));
  const isCourse = button.dataset.feedbackCategory === "course";
  document.querySelector("#feedbackCoursePicker").hidden = !isCourse;
  if (!isCourse) {
    document.querySelectorAll(".feedback-course-options button").forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-checked", "false");
    });
  }
  updateFeedbackSurveySubmitState();
}));
document.querySelectorAll(".feedback-course-options button").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".feedback-course-options button").forEach((item) => {
    const selected = item === button;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-checked", String(selected));
  });
  updateFeedbackSurveySubmitState();
}));
document.querySelector("#feedbackSurveyDesc").addEventListener("input", updateFeedbackSurveySubmitState);
document.querySelector("#submitFeedbackSurveyH5").addEventListener("click", () => {
  updateFeedbackSurveySubmitState();
  if (document.querySelector("#submitFeedbackSurveyH5").disabled) return;
  if (currentFeedbackSource === "rating-prompt") {
    const state = getRatingState();
    state.status = "feedback";
    setRatingState(state);
  }
  closeFeedbackSurveyH5();
  showToast("反馈已提交，感谢你的建议！");
});

document.querySelectorAll(".rating-options button, [data-star], #submitAppStoreRating, #skipAppStore, #closeSurveyInvite, #openSurveyH5, #closeSurveyH5, [data-survey-choice], #submitSurvey, #finishSurvey, #closeFeedbackSurveyH5, #feedbackSurveyOptions button, .feedback-course-options button, #submitFeedbackSurveyH5").forEach((button) => {
  let touched = false;
  button.addEventListener("touchend", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (touched) return;
    touched = true;
    button.click();
    window.setTimeout(() => { touched = false; }, 500);
  }, { passive: false });
});
document.querySelectorAll("[data-feedback-type]").forEach((button) => button.addEventListener("click", () => {
  feedbackType = button.dataset.feedbackType;
  document.querySelectorAll("[data-feedback-type]").forEach((item) => item.classList.toggle("is-active", item === button));
}));
document.querySelector("#feedbackDesc").addEventListener("input", (event) => {
  document.querySelector("#feedbackCount").textContent = `${event.target.value.length} / 300`;
});
document.querySelector("#submitFeedback").addEventListener("click", submitFeedback);
document.querySelector("#closeFeedback").addEventListener("click", closeFeedback);
document.querySelector("#finishFeedback").addEventListener("click", () => {
  closeFeedback();
  if (currentFeedbackSource === "rating-prompt") showToast("反馈已提交，继续加油学习吧");
});

renderLessonCards();
renderValidity();
renderLedger();
renderOrders();
renderStudyCards();
renderSmartLessons();

const initialRoutes = { "#study": studyPage, "#courses": courseSelectPage, "#real-world-courses": realWorldCoursesPage, "#expert-courses": expertCoursesPage, "#lessons": lessonsPage, "#orders": ordersPage, "#smart": smartPage, "#learning-plan": learningPlanPage, "#plan-calendar": planCalendarPage, "#extension": extensionPage, "#smart-system": smartSystemPage, "#course-report": courseReportPage, "#vip": vipPage, "#home": homePage, "#profile-edit": profileEditPage, "#fm-recent": document.querySelector("#fmRecentPage") };
if (!learningPlanEnabled && ["#learning-plan", "#plan-calendar"].includes(window.location.hash)) showPage(smartPage, "#smart");
else if (window.location.hash === "#validity") showLessonDetailTab("validity");
else if (window.location.hash === "#ledger") showLessonDetailTab("ledger");
else if (initialRoutes[window.location.hash]) showPage(initialRoutes[window.location.hash], window.location.hash);
else showPage(studyPage, "#study");

// 仅演示链接展开指定目录，不改变正常进入时的定位。
const fixedPreview = new URLSearchParams(location.search).get("preview");
if (location.hash === "#smart-system" && ["insufficient", "lessons", "units"].includes(fixedPreview)) {
  setSmartSystemVersion("fixed");
  document.querySelector("#openFixedCourseDirectory").click();
  const row = fixedDirectoryList.querySelector(fixedPreview === "insufficient" ? ".fixed-lc-group.is-insufficient" : ".fixed-lc-group");
  const unit = row?.closest(".fixed-unit-group");
  if (unit) {
    if (!unit.classList.contains("is-open")) unit.querySelector(".fixed-unit-toggle").click();
    if (fixedPreview === "lessons") {
      unit.querySelectorAll('.fixed-lc-toggle[aria-expanded="false"]').forEach(button => button.click());
    } else if (fixedPreview === "units") {
      unit.nextElementSibling?.querySelector('.fixed-unit-toggle[aria-expanded="false"]')?.click();
    }
    requestAnimationFrame(() => unit.scrollIntoView({ block: "start", behavior: "instant" }));
  }
}

window.resetPrototypeState = () => {
  writeStore("yx_rating_state", { status: "pending", dismissCount: 0, lastDismissed: 0 });
  writeStore("yx_feedback_history", []);
  writeStore("yx_learning_plan", null);
  hasSavedLearningPlan = false;
  savedLearningPlanDays = [];
  selectedLearningPlanDays = new Set();
  savedLearningPlanMode = "active";
  learningPlanMode = "active";
  smartLessonData.forEach((lesson, index) => { lesson.status = index === 0 ? "done" : index === 1 ? "ready" : "locked"; });
  renderSmartLessons();
  showToast("原型状态已重置");
};
