function addNews() {
  // 1. 取得輸入框的值
  const category = document.getElementById("category").value;
  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();

  // 2. 防呆檢查：避免空白送出
  if (title === "" || content === "") {
    alert("請輸入完整的「標題」與「內容」喔！");
    return;
  }

  // 3. 取得目前時間
  const now = new Date();
  const timeString = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  // 4. 建立新的公告卡片元素
  const list = document.getElementById("list");
  const card = document.createElement("div");
  card.className = "news-card";

  card.innerHTML = `
    <div class="card-header">
      <span class="tag">${category}</span>
      <span class="time">發布於 ${timeString}</span>
    </div>
    <h3>${title}</h3>
    <p>${content}</p>
    <button class="delete-btn" onclick="deleteNews(this)">刪除公告</button>
  `;

  // 5. 將新公告插入到列表最上方
  list.prepend(card);

  // 6. 清空輸入框方便下次輸入
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}

// 刪除公告功能
function deleteNews(button) {
  if (confirm("確定要刪除這則公告嗎？")) {
    button.parentElement.remove();
  }
}
