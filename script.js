// --------------------
// state
// --------------------
const state = {
  page: "cover",
  menuOpen: false,
  input: {
    who: "",
    when: "",
    where: "",
    what: "",
    particle: "で",
    level: 1
  },
  diary: JSON.parse(localStorage.getItem("diary") || "[]"),
  favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
  batch: []
};


// --------------------
// vocabulary（短縮）
// --------------------
WHEN_LIST = [
    "今","さっき","今日","ちょっと前","そのとき","ちょうど","一瞬","少し前","気づいたら","なんとなく",
    "今さっき","ほんの今","つい今","ついさっき","さっきのこと","さっきまで","少しさっき","数秒前","数分前","直前",
    "その直後","その少し前","その瞬間","気づいたとき","思い出したとき","ふと","ふいに","ぼんやりしてたら","なにも考えずに","何気なく",
    "タイミングよく","タイミング悪く","中途半端なとき","区切りのないとき","待っている間","立ち止まった瞬間","歩き出した瞬間","止まった瞬間","振り返ったとき","目を離した瞬間",
    "一呼吸おいて","一拍おいて","間を置いて","無意識のうちに","知らないうちに","いつの間にか","気の抜けた瞬間","集中が切れたとき","考え事をしてたとき","ぼーっとしてたとき",
    "急いでいたとき","急いでいないとき","余裕があったとき","余裕がなかったとき","待たされていたとき","待っていなかったとき","立っていたとき","歩いていたとき","止まっていたとき","曲がった直後",
    "曲がる前","通りかかったとき","通り過ぎたあと","戻ったとき","近づいたとき","離れたとき","視線を上げたとき","視線を落としたとき","時計を見たとき","見なかったとき"
]

WHERE_LIST = [
    "コンビニ","駅前","道の真ん中",
    "玄関","リビング","トイレの前","カフェ","レジ横","エレベーター",
    "職場","教室","バス停","公園","駐輪場","スーパー","廊下","交差点",
    "部屋の隅","鏡の前","階段","駐車場","ベッドの上","ソファ","コンロの前",
    "キッチン","洗濯機の横","道路脇","図書館","校門の前","バイト先",
    "ロッカー前","レジ前","ホームセンター","ドラッグストア","駅のホーム",
    "コンビニの入り口","自販機の前","スマホを取り出した場所","信号待ち","カーテンの近く"
]

WHO_LIST = [
    "信号","ドア","列","空気","タイミング","流れ","反応","気配","音","影",
    "自動ドア","エレベーター","風","鳩","時計","照明","表示","画面","ランプ","音声",
    "ボタン","センサー","機械","装置","システム","案内","表示板","モニター","掲示","文字",
    "人","誰か","前の人","後ろの人","隣の人","通りすがりの人","集団","列全体","周囲","空間",
    "場の空気","雰囲気","沈黙","ざわめき","静けさ","視線","目線","足取り","歩幅",
    "影の動き","反射","ガラス","床","天井","壁","振動","この世の全て","気流","温度",
    "音楽","BGM","アナウンス","チャイム","警告音","クリック音","作動音","無音","間","沈黙",
    "時間","スイッチ","一瞬の間","パソコン","チェキ","余白","境目","切り替わり","変化","かたつむり"
]

WHAT_LIST = [
    "直後にバナナの皮で滑った","急に靴ひもがほどけた","ドアに軽くおでこをぶつけた",
    "自動ドアに一回無視された","エレベーターのボタンを全部押してしまった",
    "何もないところでつまずいた","ポケットから小銭を全部落とした","ズボンの裾を踏んだ",
    "スマホを持ってるのに探し始めた","改札で一回引っかかった","ICカードが裏返っていた",
    "傘を開こうとして失敗した","飲み物のフタが固すぎた","急いでるのに赤信号が続いた",
    "なぜか靴下がずれていた","エスカレーターで立ち位置を間違えた","話しかけた相手が別人だった",
    "店員に話しかけたつもりが届かなかった","椅子に座ろうとして浅かった",
    "ちょっとだけコーヒーをこぼした","見過ごされた","通り過ぎた","通り過ぎられた",
    "引っかかった","船漕いでた","止まりかけた","止まりきらなかった","進みかけた",
    "やり直しになった","なかったことになった","余計な一動作が入った","一動作足りなかった","一瞬だけ止まった",
    "笑っていいのか分からなくなった","別の話題に切り替えられた","なかったことにされた","真ん中だけ抜けた","端だけズレた",
    "入れ替わった","順番を飛ばした","順番を守りすぎた","空白ができた","間が空いた",
    "間が詰まった","間違ってはいなかった","正しかったけど遅かった","正しかったけど早すぎた","理由は分からなかった",
    "説明はなかった","特に意味はなかった","偶然っぽかった","わざとじゃなさそうだった","前から決まっていたみたいだった",
    "自販機のボタンを一回多く押した",
    "誰も踏んでない床でちょっと滑った","風で帽子がずれた","紙が一枚めくれただけ","ハンカチが落ちたけど誰も拾わなかった",
    "荷物の角がちょっと当たった","自分の影とぶつかった気がした","ドアノブに手がかかったけど開かなかった",
    "信号が青になった瞬間に止まってた","歩くタイミングを間違えた","前の人の後ろに立ちすぎた","少しだけ列の順番がズレた"
]

ENDINGS = [
    "今日は、空気がちょっとだけ濁ってただけだよ。",
    "たぶん世界が少し寝ぼけてただけだから、あなたのせいじゃないよ。",
    "今日の運勢、三年前に使った消しゴムが決めたらしいから気にしなくてOK。",
    "道があなたに優しくない日って、たまにあるよね。",
    "小さなズレは、明日のおもしろポイントらしいよ。",
    "今日のあなた、ちょっと風に振り回されてただけだと思う。",
    "無理に元気出さなくて大丈夫。靴だって迷う日があるしね。",
    "気配がざわつく日は、早く帰ってお茶して正解だよ。",
    "今日すれ違った人たち、みんなボタンを掛け違えてたらしいよ。",
    "世界がほんの少し揺れてただけ。あなたはいつもどおり。",
    "ドリンクのフタすらうまくいかない日は、何しても可愛いよ。",
    "今日はページのめくり方があなたに厳しかっただけ。",
    "思ったより大変だったね。イスもたぶん応援してたよ。",
    "風の機嫌が悪くて、あなたの髪だけ狙われてたらしい。",
    "今日の疲れは、明日のあなたに返してあげるって世界が言ってた。",
    "あなたの今日の不調、たぶん天気が勝手に決めたんだと思う。",
    "うまくいかない日は、ドアもだいたい固いんだよね。",
    "少しズレてたのは世界のほう。あなたはよくやったよ。",
    "今日のあなた、静かにがんばってて好きだよ。",
    "ちょっとだけ、気持ちが追いつかない時間だったね。",
    "無理しないでいいよ。ペンですら休みたがってた日だし。",
    "今日のモヤは、世界があなたに“ゆっくりしていいよ”って言ってる合図。",
    "あれこれ考えなくても大丈夫。歩幅が戻れば全部うまくいくよ。",
    "気づいてないかもだけど、今日もちゃんとあなた可愛いよ。",
    "大丈夫、今日のあなた柔らかくてすごく良かったよ。",
    "今日は、空がちょっとだけあなたを見守り損ねてただけ。",
    "変な日だったね。でもそれ、あなたのせいじゃないよ。",
    "疲れたら、景色に頼っていいんだよ。たぶん助けてくれるから。",
    "今日のモヤ、明日の光に変換される予定だよ。",
    "お疲れさま。まあそんな日もあるよね。"
]


const rand = arr => arr[Math.floor(Math.random() * arr.length)];

// --------------------
// helpers
// --------------------
function pick(user, list, ratio = 0.3) {
  if (user && Math.random() < ratio) return user;
  return rand(list);
}

function generateSentence() {
  const when = state.input.level >= 2 ? pick(state.input.when, WHEN_LIST) : state.input.when;
  const where = state.input.level >= 3 ? pick(state.input.where, WHERE_LIST) : state.input.where;
  const who = pick(state.input.who, WHO_LIST);
  const what = pick(state.input.what, WHAT_LIST);

  return `${when ? when + "、" : ""}${who}が${where ? where + state.input.particle : ""}${what}。`;
}

function saveDiary(text) {
  state.diary.unshift({ text, time: new Date().toLocaleString() });
  localStorage.setItem("diary", JSON.stringify(state.diary));
}

function illustBlock(start, end) {
  const images = [];
  const maxAttempts = 50; // 置けるまでの試行回数
  const imgSize = 60;

  for (let i = start; i <= end; i++) {
    let top, left;
    let attempt = 0;
    let overlap;

    do {
      top = Math.floor(Math.random() * (window.innerHeight - imgSize));
      left = Math.random() < 0.5
        ? Math.floor(Math.random() * 80)                    // 左側
        : Math.floor(window.innerWidth - 80 - imgSize - Math.random() * 80); // 右側

      overlap = images.some(img => {
        return Math.abs(img.top - top) < imgSize && Math.abs(img.left - left) < imgSize;
      });

      attempt++;
    } while (overlap && attempt < maxAttempts);

    const rot = (Math.random() * 20 - 10).toFixed(1) + "deg";

    images.push({top, left}); // 置いた位置を記録

    images[i-start].html = `<img src="assets/illust_${String(i).padStart(2,"0")}.png"
                      style="--mt:${top}px; --ml:${left}px; --rot:${rot};">`;
  }

  return `<div class="side-illust">` + images.map(img => img.html).join("") + `</div>`;
}


// --------------------
// render
// --------------------
function render(){
  const app = document.getElementById("app");

  // --------------------
  // Cover page
  // --------------------
  if (state.page === "cover") {
    app.innerHTML = `
    <div class="cover">
      <img src="assets/logo.png" alt="モヤほどきロゴ" class="cover-logo">
      <div class="thought-layer"></div>
      <button id="startBtn">START</button>
    </div>
  `;

  const startBtn = document.getElementById("startBtn");
  startBtn.addEventListener("click", () => go("input"));

    // 思考イラスト生成
    const layer = document.querySelector(".thought-layer");
    const COUNT = 16;
    for (let i = 0; i < COUNT; i++) {
      const thought = document.createElement("img");
      thought.className = "thought";
      thought.src = "assets/moya.svg";
      
      const depth = Math.random();
      const top = Math.random() * 90 + 5;
      const size = 40 + depth * 40;
      const speed = 20 + depth * 20; // 秒
      
      const startX = window.innerWidth + Math.random() * 200; // 右端＋余白
      const endX = -size - Math.random() * 50;             // 左端−余白
      
      thought.style.top = `${top}%`;
      thought.style.width = `${size}px`;
      thought.style.opacity = 0.2 + depth * 0.6;
      thought.style.filter = `blur(${(1 - depth) * 1.5}px)`;
      thought.style.zIndex = Math.floor(depth * 10);

      thought.style.setProperty('--start-x', startX + 'px');
      thought.style.setProperty('--end-x', endX + 'px');

      thought.style.animation = `drift ${speed}s linear infinite`;
      thought.style.animationDelay = `-${Math.random() * speed}s`;

      thought.addEventListener("click", () => {
        thought.src = "assets/hukidashi.svg";
        thought.classList.add("pop");
        setTimeout(() => thought.classList.remove("pop"), 300);
      });
      
      layer.appendChild(thought);
    }

  }


  // --------------------
  // Input page
  // --------------------
  if (state.page === "input") {
    app.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h1>モヤほどき</h1>
        <button id="menuBtn">☰</button>
      </div>

      ${state.menuOpen ? `
        <div class="menu">
          <button onclick="go('diary')">Diary</button>
          <button onclick="go('about')">About</button>
        </div>
      ` : ""}

      <div style="position:relative; margin-top:12px;">
        ${illustBlock(1,10)}

        <div class="form-area">
          <div class="input-row">
            <span class="input-icon">👤</span>
            <input placeholder="（すれ違った人／猫／歩きスマホ…など）"
              oninput="state.input.who=this.value">
          </div>

          <div class="input-row">
            <span class="input-icon">🕑</span>
            <input placeholder="（さっき／昨日／出発前…など）"
              oninput="state.input.when=this.value">
          </div>

          <div class="input-row">
            <span class="input-icon">📍</span>
            <input placeholder="（駅前／カフェ／道端…など）"
              oninput="state.input.where=this.value">
          </div>

          <select onchange="state.input.particle=this.value">
            <option value="で">で</option>
            <option value="に">に</option>
            <option value="も">も</option>
          </select>

          <div class="input-row">
            <span class="input-icon">💭</span>
            <input placeholder="（座っていた／遮ってきた…など）"
              oninput="state.input.what=this.value">
          </div>

          <div class="small-note">ずらしレベル</div>
          <input type="range" min="1" max="3" value="1"
            oninput="state.input.level=this.value">

          <button onclick="transform(1)">変換してみる</button>
          <button onclick="transform(10)">10連ガチャ</button>
        </div>
      </div>
    `;

    // メニューボタン
    document.getElementById("menuBtn").addEventListener("click", () => {
      state.menuOpen = !state.menuOpen;
      render();
    });
  }

  // --------------------
  // Result page
  // --------------------
  if (state.page === "result") {
    app.innerHTML = `
      ${state.batch.map(b => `
        <div class="result">${b}</div>
        <button onclick="toggleFav('${b.replace(/'/g, "")}')">
          ${state.favorites.includes(b) ? "★ お気に入り" : "☆ お気に入り"}
        </button>
        <hr>
      `).join("")}

      <button onclick="go('input')">戻る</button>
      <button onclick="go('letter')">おしまい</button>
    `;
  }

  // --------------------
  // Diary page
  // --------------------
  if (state.page === "diary") {
    app.innerHTML = `
      <h1>日記</h1>
      ${state.diary.map(d => `
        <div class="card">
          <b>${d.time}</b><br>${d.text}
        </div>
      `).join("")}
      <button onclick="go('input')">戻る</button>
    `;
  }

  // --------------------
  // About page
  // --------------------
  if (state.page === "about") {
    app.innerHTML = `
      <h1>モヤほどきについて</h1>
      <div class="info-box">
        出来事変換機は、日常でふと生まれるモヤっとした出来事を<br>
        少しだけ違う角度から見てみるツールです。<br><br>
        正解も、励ましも、前向きもありません。<br>
        ただ少しだけズレた言葉が返ってきます。
      </div>
      <button onclick="go('input')">戻る</button>
    `;
  }

  // --------------------
  // Letter page
  // --------------------
  if (state.page === "letter") {
    app.innerHTML = `
      <h1>おしまい</h1>
      <div class="info-box">${rand(ENDINGS)}</div>
      <button onclick="go('input')">ホーム</button>
      <button onclick="go('diary')">日記を見る</button>
    `;
  }
}


// --------------------
function toggleFav(text) {
  if (state.favorites.includes(text)) {
    state.favorites = state.favorites.filter(f => f !== text);
  } else {
    state.favorites.push(text);
  }
  localStorage.setItem("favorites", JSON.stringify(state.favorites));
  render();
}

function go(page) {
  state.page = page;
  render();
}

function transform(times) {
  state.batch = [];
  state.page = "result";

  const app = document.getElementById("app");
  app.innerHTML = `<div class="small-note">言葉を探しています…</div>`;

  let i = 0;

  setTimeout(() => {
    app.innerHTML = `<div id="results"></div>
      <button onclick="go('input')">戻る</button>
      <button onclick="go('letter')">おしまい</button>
    `;

    const box = document.getElementById("results");

    const timer = setInterval(() => {
      const s = generateSentence();
      state.batch.push(s);
      saveDiary(s);

      const div = document.createElement("div");
      div.className = "result pop";
      div.textContent = s;

      box.appendChild(div);

      i++;
      if (i >= times) clearInterval(timer);
    }, 400);
  }, 800);
}

// init
render();
