# 🎹 ScoreBeats Piano

**楽譜（五線譜）を流れる音符に合わせて演奏できる、ブラウザ完結型のピアノ練習＆リズムゲームWebアプリ**  
**A browser-based piano practice & rhythm game web app where you play along with notes scrolling across sheet music.**

🔗 **Play Now / 今すぐプレイ:** [https://mtakahashi020-dev.github.io/scorebeats-piano/](https://mtakahashi020-dev.github.io/scorebeats-piano/)

### 📸 Screenshots / 画面イメージ

| 本番モード（ダークモード譜面） | 練習モード（A-Bリピート・待機機能） |
| :---: | :---: |
| [Ranked Mode Dark]<img width="2992" height="1748" alt="20261214_piano2" src="https://github.com/user-attachments/assets/ca413868-0c2c-43e0-93f3-e17dc0609af9" /> | [Practice Mode Light]<img width="2992" height="1815" alt="20261214_piano1" src="https://github.com/user-attachments/assets/d0056ffc-5692-49ee-8e35-8763f1b59d98" />|

---

## 🇯🇵 日本語 (Japanese)

### ✨ 主な特徴
* **インストール不要・完全ブラウザ動作**: サーバー通信やインストールは一切不要。URLを開くだけですぐに遊べます。
* **お好きなMIDIファイル (.mid) で演奏**: 手持ちのStandard MIDIファイルを読み込んで練習・プレイ可能（ブラウザ内に自動保存されます）。初めての方でもすぐ試せる**内蔵デモ曲3曲**（きらきら星・カノン・エリーゼのために）も収録。
* **電子ピアノ（Web MIDI）＆ PCキーボード両対応**:
  * USB / Bluetooth接続の電子ピアノ・MIDIキーボードにリアルタイム対応（Google Chrome / Microsoft Edge推奨）。
  * MIDI機器がなくても、PCキーボードの2段配列（下段 `Z〜M` / 上段 `Q〜P` / オクターブ移動 `←` `→` / サステインペダル `Space`）ですぐに演奏できます。
* **本番モード ＆ 練習モード**:
  * **本番モード**: 最初から最後まで通して演奏し、魂ゲージ75%以上でノルマクリア！ランク・達成率・スコア履歴＆成長グラフが自動記録されます。
  * **練習モード**: シークバー、5秒スキップ、長押し巻戻・早送、**A-Bリピート**、速度変更（0.5x〜1.5x）、**待機モード**（正しい鍵盤を押すまで一時停止）、メトロノームなど充実の反復練習機能を搭載。
* **高度な楽譜表示・アシスト機能**:
  * 調号の自動判定＆手動切替（♯/♭/♮の楽譜ルール準拠）、大譜表／ト音記号のみ／ヘ音記号のみ切替、ダークモード譜面、右手・左手の片手練習、和音の単音化アシスト、ペダル自動生成など。
* **SNSシェア用リザルトコピー**: 入力デバイス（MIDI鍵盤 / PCキー）や演奏条件タグ付きでリザルトをワンクリックコピーできます。

### 🎮 基本操作

| 操作 | 対応キー / アクション |
| :--- | :--- |
| **鍵盤演奏 (下段 C3〜B3)** | `Z` `S` `X` `D` `C` `V` `G` `B` `H` `N` `J` `M` |
| **鍵盤演奏 (上段 C4〜E5)** | `Q` `2` `W` `3` `E` `R` `5` `T` `6` `Y` `7` `U` `I` `9` `O` `0` `P` |
| **オクターブ移動 (PCキー)** | `←` / `→` 矢印キー |
| **サステインペダル** | `Space` キー（またはMIDIペダル）を緑のバーに合わせて踏み、終端の丸で離す |

---

## 🇺🇸 English

### ✨ Key Features
* **100% Browser-Based (No Installation Required)**: Runs completely client-side with zero server uploads. Just open the link and start playing.
* **Play Any Standard MIDI File (.mid)**: Load your own `.mid` files (automatically saved locally in your browser via IndexedDB) or try the **3 built-in demo songs** (*Twinkle Star*, *Canon in C*, and *Für Elise*) right away.
* **Digital Piano (Web MIDI) & PC Keyboard Support**:
  * Connect any USB / Bluetooth MIDI keyboard via Web MIDI API (Google Chrome / Microsoft Edge recommended).
  * No MIDI keyboard? Play immediately using the 2-row PC keyboard layout (`Z–M` & `Q–P`, `←`/`→` for octave shift, `Space` for sustain pedal).
* **Ranked Mode & Practice Mode**:
  * **Ranked Mode**: Play from start to finish and clear the 75% Soul Gauge line. Tracks your rank, accuracy, personal bests, and score growth graph.
  * **Practice Mode**: Includes seek bar, `±5s` skip, hold rewind/fast-forward, **A-B Loop**, playback speed (`0.5x–1.5x`), **Wait Mode** (pauses until you hit the right key), and a customizable metronome.
* **Rich Sheet Music & Assist Options**:
  * Automatic key signature detection & manual override, Grand Staff / Treble-only / Bass-only views, Dark Mode score, Left/Right hand solo practice, chord simplification assists, and auto-pedal generation.
* **One-Click Result Sharing**: Copy formatted score results complete with input device (`MIDI` / `PC Key`) and play condition badges.

### 🎮 Controls

| Action | Key / Input |
| :--- | :--- |
| **Lower Octave (C3–B3)** | `Z` `S` `X` `D` `C` `V` `G` `B` `H` `N` `J` `M` |
| **Upper Octave (C4–E5)** | `Q` `2` `W` `3` `E` `R` `5` `T` `6` `Y` `7` `U` `I` `9` `O` `0` `P` |
| **Octave Shift (PC Key)** | `←` / `→` Arrow keys |
| **Sustain Pedal** | Hold `Space` bar (or MIDI sustain pedal) during green pedal bars and release at the end circle |

---

## 🛠 Tech Stack / 使用技術
* Pure HTML5 / CSS3 / Vanilla JavaScript (Single-file architecture)
* HTML5 Canvas API (Real-time sheet music & 88-key piano rendering)
* Web MIDI API & Web Audio API
* IndexedDB & LocalStorage (Client-side MIDI & score persistence)

## 📜 Credits & MIDI Licenses / 音源クレジット・ライセンス

Some built-in classical MIDI files in the `midi/` directory are sourced from the **[Mutopia Project](https://mutopiaproject.org)** and are distributed under the **Creative Commons Attribution-ShareAlike 4.0 International License ([CC BY-SA 4.0](https://creativecommons.org))** (or Public Domain / MuseScore contributors, as noted per track in `midi/catalog.json` and in-app upon track selection).

本リポジトリの `midi/` フォルダ内に収録されている一部のクラシックMIDIデータは、**[Mutopia Project](https://mutopiaproject.org)** や MuseScore の公開データより入手したものであり、各曲の制作者クレジット表記のもと **Creative Commons 表示-継承 4.0 国際ライセンス（[CC BY-SA 4.0](https://creativecommons.org)）**（またはパブリックドメイン）に従って利用・再配布しています。

---

## 🔒 License / ライセンス

**Copyright (c) 2026 mtakahashi020-dev. All Rights Reserved.**

本ソフトウェア（ScoreBeats Piano）のソースコードおよび独自デザインの無断複製・改変・再配布は禁止されています。個人的な練習・学習目的でのWebアプリの利用は無償で許可されています。詳細は [LICENSE](./LICENSE) をご確認ください。

Unauthorized copying, modification, or redistribution of the source code and original assets of this software (ScoreBeats Piano) is prohibited. Free use of the web application for personal practice and learning is permitted. See [LICENSE](./LICENSE) for details.
