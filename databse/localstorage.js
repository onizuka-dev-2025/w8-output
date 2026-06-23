if(('localStorage' in window) && (window.localStorage !== null)) {
    // ローカルストレージが使える
} else {
    // 使えない。。。
}

const form = document.querySelector('.form');
//formという変数にindex.htmlのformクラスの要素を代入する

form.addEventListener('submit', (event) => {
  event.preventDefault();
//

  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;

  localStorage.setItem('email', email);
  localStorage.setItem('password', password);
});

// ページを開いたとき、保存済みの値があればinputに入れる
const savedEmail = localStorage.getItem('email');
const savedPassword = localStorage.getItem('password');

if (savedEmail) {
  document.querySelector('#email').value = savedEmail;
}

if (savedPassword) {
  document.querySelector('#password').value = savedPassword;
}
