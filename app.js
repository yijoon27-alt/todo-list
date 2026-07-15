// 1. HTML 화면 요소 가져오기
const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");

// [추가] 실시간 개수 표시용 HTML 텍스트 태그 가져오기
const totalCount = document.querySelector("#totalCount");
const doneCount = document.querySelector("#doneCount");
const pendingCount = document.querySelector("#pendingCount");

// 2. 폼 제출 감지 이벤트
todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const todoText = todoInput.value.trim();

  if (todoText === "") {
    alert("할 일을 입력하세요.");
    todoInput.focus(); 
    return; 
  }

  addTodo(todoText);

  todoInput.value = "";
  todoInput.focus();
});

// 3. 할 일을 화면에 조립해 넣는 핵심 함수
function addTodo(todoText) {
  // ① 한 줄 항목 li 생성
  const todoItem = document.createElement("li");
  todoItem.className = "todo-item";

  // ② 체크박스 아이콘과 글자를 함께 담을 묶음 상자(div) 생성
  const todoContent = document.createElement("div");
  todoContent.className = "todo-content";

  // ③ 동그라미 아이콘 생성
  const checkboxIcon = document.createElement("div");
  checkboxIcon.className = "checkbox-icon";

  // ④ 텍스트 글씨 상자 생성
  const todoTextSpan = document.createElement("span");
  todoTextSpan.textContent = todoText;

  // ⑤ 묶음 상자 조립하기
  todoContent.appendChild(checkboxIcon);
  todoContent.appendChild(todoTextSpan);

  // ⑥ 버튼 2개 상자 생성
  const actionBox = document.createElement("div");
  actionBox.className = "todo-actions";

  const doneButton = document.createElement("button");
  doneButton.type = "button";
  doneButton.className = "done-button";
  doneButton.textContent = "완료";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.textContent = "삭제";

  // ⑦ [기능] 완료 버튼 누르면 취소선 & 파란색 동그라미 적용 후 개수 다시 세기
  doneButton.addEventListener("click", function () {
    todoItem.classList.toggle("done");
    updateCount(); // 👈 상태가 바뀌었으니 개수 다시 계산!
  });

  // ⑧ [기능] 삭제 버튼 누르면 줄 제거 후 개수 다시 세기
  deleteButton.addEventListener("click", function () {
    todoItem.remove();
    updateCount(); // 👈 줄이 지워졌으니 개수 다시 계산!
  });

  // ⑨ 조립하기
  actionBox.appendChild(doneButton); 
  actionBox.appendChild(deleteButton); 
  
  todoItem.appendChild(todoContent); 
  todoItem.appendChild(actionBox); 

  // ⑩ 화면 리스트에 추가
  todoList.appendChild(todoItem);

  // ⑪ [핵심] 추가되었으니 개수 다시 계산하기!
  updateCount();
}

// 4. [추가] 실시간 전체/완료/남은 일 개수 계산 함수
function updateCount() {
  // 현재 화면에 있는 전체 li 개수
  const total = document.querySelectorAll(".todo-item").length;
  // 현재 완료(done) 이름표가 붙은 li 개수
  const done = document.querySelectorAll(".todo-item.done").length;
  // 전체에서 완료를 뺀 나머지 개수
  const pending = total - done;

  // 화면 하단 통계창 글자 갈아끼우기
  totalCount.textContent = total;
  doneCount.textContent = done;
  pendingCount.textContent = pending;
}