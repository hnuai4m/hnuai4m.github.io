# 홈페이지 업데이트 매뉴얼

사이트: https://hnuai4m.github.io/

## 기본 방법 (모든 섹션 공통)

1. [index.html 편집 화면](https://github.com/hnuai4m/hnuai4m.github.io/edit/main/index.html)을 엽니다.
2. `Ctrl+F` (Mac은 `Cmd+F`)로 아래 표의 "찾을 글자"를 찾습니다.
3. 예시를 복사해 넣고 내용만 바꿉니다. `<`, `>`, `"` 기호는 지우지 않습니다.
4. 오른쪽 위 **Commit changes**를 두 번 누르면 저장됩니다. 보통 1~2분 뒤 사이트에 반영됩니다.

| 섹션 | 찾을 글자 |
| --- | --- |
| 뉴스레터 | `id="newsletter"` |
| 논문, 특허 | `id="publications"` |
| 공지 | `id="notice"` |
| 구성원 | `id="members"` |
| 연구 분야 | `id="research"` |
| 강의 | `id="lecture"` |
| 사진 | `id="gallery"` |
| 소개, 연락처 | `id="about"`, `id="contact"` |

사진이나 그림은 먼저 올린 다음 `index.html`에 파일 이름을 적습니다. 파일 이름은 `member-hong.jpg`처럼 영문 소문자, 숫자, `-`만 쓰고, 대소문자와 확장자까지 똑같이 적습니다. 가로 1300픽셀, 1MB 이하가 적당합니다.

## 1. 뉴스레터

### 소식 한 줄 추가

`<h3>소식</h3>` 아래 `<dl class="rows">` 바로 다음 줄에 넣습니다.

```html
<div><dt>2027년 1월</dt><dd>NdFeB 최신 논문 분석결과 배포</dd></div>
```

### 새 글이나 분석 결과 추가

1. 그림을 [newsletter/img 업로드](https://github.com/hnuai4m/hnuai4m.github.io/upload/main/newsletter/img)에 올립니다.
2. [글 양식](https://github.com/hnuai4m/hnuai4m.github.io/blob/main/newsletter/_template.html)의 내용을 복사합니다.
3. [새 파일 만들기](https://github.com/hnuai4m/hnuai4m.github.io/new/main/newsletter)에서 이름을 `2027-01-ndfeb.html`처럼 적고, 붙여 넣은 뒤 제목, 본문, 그림 파일 이름을 바꿔 저장합니다.
4. `index.html`의 `<div class="boards">` 바로 다음 줄에 카드를 넣습니다.

```html
<a href="newsletter/2027-01-ndfeb.html"><b>글 제목</b><span>한 줄 설명</span><i>글 읽기</i></a>
```

이미 만든 HTML 파일이 있으면 [newsletter 업로드](https://github.com/hnuai4m/hnuai4m.github.io/upload/main/newsletter)에 올리고 4번만 하면 됩니다. 단, 아래 "데이터 공개 주의"를 먼저 확인합니다.

## 2. 논문과 특허

### 논문 추가

해당 연도(예: `<h3>2027</h3>`) 아래 `<ul class="pubs">` 바로 다음 줄에 넣습니다.

```html
<li><span class="n">19</span><div><b><a href="https://doi.org/논문주소">논문 제목</a></b><small>저자. 학술지 권, 쪽 (2027)</small></div></li>
```

링크가 없으면 `<b>논문 제목</b>`으로 씁니다.

### 새 연도 추가

가장 최근 연도의 `<h3>` 바로 위에 넣습니다.

```html
<h3>2028</h3>
<ul class="pubs">
  <li><span class="n">20</span><div><b>논문 제목</b><small>저자. 학술지 권, 쪽 (2028)</small></div></li>
</ul>
```

### 특허 추가

`<h3>특허 출원 및 등록</h3>` 아래 `<dl class="rows">` 바로 다음 줄에 넣습니다.

```html
<div><dt>2027.01 출원</dt><dd>특허 이름 <span class="soft">(출원번호, 지원사업)</span></dd></div>
```

## 3. 공지

`id="notice"` 아래 `<dl class="rows">` 바로 다음 줄에 넣습니다. 학생 모집 문구는 그 위 `<div class="call">` 안에서 고칩니다.

```html
<div><dt>2027.01.15</dt><dd>공지 내용</dd></div>
```

## 4. 구성원

1. 사진을 [assets/img 업로드](https://github.com/hnuai4m/hnuai4m.github.io/upload/main/assets/img)에 올립니다.
2. `<h3>재학생</h3>` 아래 `<div class="people">` 바로 다음 줄에 넣습니다.

```html
<div><img src="assets/img/member-hong.jpg" alt="홍길동"><h4>홍길동</h4><p>연구 주제</p></div>
```

졸업하면 그 줄을 잘라내 `<h3>졸업생</h3>` 아래 `<div class="people">` 다음 줄로 옮깁니다.

## 5. 연구 분야

### 연구 소개 추가 (그림 포함)

1. 그림을 [assets/img 업로드](https://github.com/hnuai4m/hnuai4m.github.io/upload/main/assets/img)에 올립니다.
2. `<h3>현재 연구 중인 분야</h3>` 바로 위에 넣습니다.

```html
<article class="project">
  <h3>연구 제목</h3>
  <p>연구 소개 한두 문장</p>
  <figure class="zoom"><button aria-label="크게 보기"><img src="assets/img/research-new.jpg" loading="lazy" alt="그림 설명"></button><figcaption>그림 설명</figcaption></figure>
</article>
```

### 연구 주제 한 줄 추가

`<ul class="plain topics">` 바로 다음 줄에 넣습니다. 오른쪽 표시는 High, Medium, Basic 중에 씁니다.

```html
<li>연구 주제<span>High</span></li>
```

## 6. 강의

`id="lecture"` 아래 `<dl class="rows">` 바로 다음 줄에 넣습니다.

```html
<div><dt>2027 Spring</dt><dd>과목 이름, 과목 이름</dd></div>
```

## 7. 사진

1. 사진을 [assets/img 업로드](https://github.com/hnuai4m/hnuai4m.github.io/upload/main/assets/img)에 올립니다.
2. `<div class="shots">` 바로 다음 줄에 넣습니다.

```html
<figure><button aria-label="크게 보기"><img src="assets/img/gallery-2027-01.jpg" loading="lazy" alt="사진 설명"></button><figcaption>사진 설명, 2027년 1월</figcaption></figure>
```

## 8. 소개와 연락처

`id="about"`에서 약력을, `id="contact"`에서 연락처를 직접 고칩니다. 이메일은 여러 곳에 있으니 `chnam@hnu.ac.kr`을 찾아 모두 바꿉니다.

## 데이터 공개 주의

이 저장소에 올린 파일은 누구나 내려받을 수 있고, 지워도 이전 기록에 남습니다.

- 원본 CSV나 엑셀 파일은 올리지 않습니다.
- 대시보드 HTML은 화면에 안 보여도 안에 원본 데이터가 들어 있을 수 있습니다. 그래프를 PNG 그림으로 저장해 올리는 편이 안전합니다.

## 잘못 고쳤을 때

[index.html 수정 기록](https://github.com/hnuai4m/hnuai4m.github.io/commits/main/index.html)에서 이전 버전을 열어 전체 내용을 복사한 뒤, 편집 화면에 붙여 넣고 저장하면 되돌아갑니다.
