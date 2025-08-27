// グループ数に応じて名前の入力欄を動的に生成する関数
function generateNameInputs() {
    const groupCount = parseInt(document.getElementById('groupCount').value, 10);
    const container = document.getElementById('nameInputsContainer');

    // コンテナを一旦空にする
    container.innerHTML = '';

    // 指定されたグループ数だけ入力欄を生成
    for (let i = 0; i < groupCount; i++) {
        const groupName = String.fromCharCode('A'.charCodeAt(0) + i); // A, B, C...

        // 各入力欄のHTMLを作成
        const inputDiv = document.createElement('div');
        inputDiv.innerHTML = `
            <label for="names-${i}">${groupName}グループの名前（改行して入力）:</label>
            <textarea id="names-${i}" class="name-input" rows="8" cols="30" placeholder="山田太郎
鈴木花子
佐藤一郎"></textarea>
        `;
        container.appendChild(inputDiv);
    }
}

// チームを作成するメインの関数
function createTeams() {
    // 1. 入力情報を取得
    const teamSize = parseInt(document.getElementById('teamSize').value, 10);
    // クラス名を頼りに、生成された全てのテキストエリアを取得
    const nameInputs = document.querySelectorAll('.name-input');
    
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = ''; // 前回の結果をクリア

    // 2. 各グループごとに入力された名前を取得し、チームを作成
    nameInputs.forEach((textarea, index) => {
        const groupName = String.fromCharCode('A'.charCodeAt(0) + index);
        let names = textarea.value.split('\n').filter(name => name.trim() !== '');

        // 結果表示用のHTMLを追記していく
        resultDiv.innerHTML += `<h3>${groupName}グループ</h3>`;

        if (names.length === 0) {
            resultDiv.innerHTML += '<p>メンバーがいません</p>';
            return; // このグループの処理を終了し、次のグループへ
        }

        // 3. 各グループのメンバーをシャッフル
        for (let i = names.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [names[i], names[j]] = [names[j], names[i]];
        }
        
        // 4. シャッフルしたリストから指定された人数でチームを作成
        let teamsHtml = '<ul>';
        for (let i = 0; i < names.length; i += teamSize) {
            const teamMembers = names.slice(i, i + teamSize);

            // チームが作れる（または余りが出る）場合
            if (teamMembers.length > 0) {
                const prefix = teamMembers.length === 1 ? '余り' : `チーム`;
                teamsHtml += `<li>${prefix}: ${teamMembers.join(' & ')}</li>`;
            }
        }
        teamsHtml += '</ul>';
        resultDiv.innerHTML += teamsHtml;
    });
}