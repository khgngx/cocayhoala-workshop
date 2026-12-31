<a id="readme-top"></a>

<br />
<div align="center">
  <a href="https://khgngx.github.io/cocayhoala-workshop/">
    <img src="assets/poster-original.jpg" alt="Cỏ Cây Hoa Lá Workshop Poster" width="320">
  </a>

  <h1 align="center">Cỏ Cây Hoa Lá — Workshop</h1>

  <p align="center">
    <b>Từ Thảo Dược Việt Đến Mỹ Phẩm Thuần Chay (CSR: Ươm Mầm Đất Việt).</b>
    <br />
    Interactive landing page with WebGL shaders, morning sunrays, 2D Canvas herbal particles, and 3D parallax built for the Cỏ Cây Hoa Lá workshop.
    <br />
    <br />
    <a href="https://khgngx.github.io/cocayhoala-workshop/"><strong>View live demo »</strong></a>
    &middot;
    <a href="https://github.com/khgngx/cocayhoala-workshop/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/khgngx/cocayhoala-workshop/issues/new?labels=enhancement">Request Feature</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Event-Feb--Mar_2027-2E7D32?style=for-the-badge" alt="Event Feb-Mar 2027">
    <img src="https://img.shields.io/badge/Duration-120_mins-558B2F?style=for-the-badge" alt="120 minutes">
    <img src="https://img.shields.io/badge/Deploy-GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
    <img src="https://img.shields.io/badge/Build_step-none-388E3C?style=for-the-badge" alt="No build step">
  </p>
</div>

[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li><a href="#getting-started">Getting Started</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#collaborators">Collaborators</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<a id="about-the-project"></a>

## About The Project / Giới thiệu

**Cỏ Cây Hoa Lá — Workshop** is an interactive web experience developed from the **CSR: Ươm Mầm Đất Việt** campaign poster.

Trang web tương tác với hiệu ứng chuyển động sống động (WebGL shader, tia nắng sớm, hạt phấn hương thảo mộc 2D Canvas và 3D Parallax) được phát triển từ poster chiến dịch **CSR: Ươm Mầm Đất Việt**.

* **Production (GitHub Pages):** https://khgngx.github.io/cocayhoala-workshop/
* **Sự kiện:** Tháng 02–03/2027 (120 phút) • GigaMall, TP. Thủ Đức, TP. Hồ Chí Minh

### Features / Tính năng

* **WebGL shader & morning sunrays** — Hiệu ứng ánh sáng sớm chuyển động mượt mà ngay trên trình duyệt.
* **2D Canvas herbal particles** — Hạt phấn hương thảo mộc bay lơ lửng tương tác theo chuyển động chuột.
* **3D Parallax hero** — Chiều sâu lớp ảnh poster và chi tiết thảo dược khi di chuyển hoặc cuộn trang.
* **Zero build step** — Chạy trực tiếp trên GitHub Pages không cần bundler.

### Built With / Công nghệ

[![HTML5][HTML5-shield]][HTML5-url]
[![CSS3][CSS3-shield]][CSS3-url]
[![JavaScript][JS-shield]][JS-url]

<a id="project-structure"></a>

### Project Structure / Cấu trúc dự án

```text
cocayhoala-workshop/
├── index.html          # Main landing page
├── styles.css          # Layout, animations, responsive styling
├── script.js           # WebGL shader, 2D Canvas particles, 3D parallax
├── assets/             # Poster and herbal detail photography
└── .github/assets/     # README collaborator cards and icons
```

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="getting-started"></a>

## Getting Started / Bắt đầu

### Prerequisites / Yêu cầu

* A modern web browser (Chrome, Safari, Firefox, Edge)
* Optional: Python 3 to run a local static server

### Installation / Cài đặt

```sh
git clone https://github.com/khgngx/cocayhoala-workshop.git
cd cocayhoala-workshop
python3 -m http.server 8000
```

## Usage / Sử dụng

Open `http://localhost:8000` in your browser, or visit the live deployment at https://khgngx.github.io/cocayhoala-workshop/. Move your cursor across the hero section to interact with the 3D parallax and herbal particles.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="roadmap"></a>

## Roadmap / Lộ trình

- [x] Interactive hero with WebGL shader & 3D parallax
- [x] 2D Canvas herbal particle effects & morning sunrays
- [x] Deployed on GitHub Pages
- [ ] Add event registration form integration

See the [open issues](https://github.com/khgngx/cocayhoala-workshop/issues).

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="contributing"></a>

## Contributing / Đóng góp

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'feat: add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="license"></a>

## License / Giấy phép

No explicit license file is currently included in this repository. Contact the author for usage permissions. Repo chưa có file giấy phép, vui lòng liên hệ tác giả để xin phép sử dụng.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="contact"></a>

## Contact / Liên hệ

Nguyen Van Khang - [@khgngx](https://github.com/khgngx)

Project Link: [https://github.com/khgngx/cocayhoala-workshop](https://github.com/khgngx/cocayhoala-workshop)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="collaborators"></a>

## Collaborators / Thành viên

<p>
  <a href="https://github.com/khgngx"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/khgngx-dark.png"><img src=".github/assets/khgngx-light.png" width="140" alt="Khang (@khgngx)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://antigravity.google/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/anti-dark.png"><img src=".github/assets/anti-light.png" width="140" alt="Anti (Antigravity)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/claude-dark.png"><img src=".github/assets/claude-light.png" width="140" alt="Claude (Claude Code)"></picture></a>
</p>

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

<a id="acknowledgments"></a>

## Acknowledgments / Lời cảm ơn

* Cỏ Cây Hoa Lá — **CSR: Ươm Mầm Đất Việt**
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

[forks-shield]: https://img.shields.io/github/forks/khgngx/cocayhoala-workshop.svg?style=for-the-badge
[forks-url]: https://github.com/khgngx/cocayhoala-workshop/network/members
[stars-shield]: https://img.shields.io/github/stars/khgngx/cocayhoala-workshop.svg?style=for-the-badge
[stars-url]: https://github.com/khgngx/cocayhoala-workshop/stargazers
[issues-shield]: https://img.shields.io/github/issues/khgngx/cocayhoala-workshop.svg?style=for-the-badge
[issues-url]: https://github.com/khgngx/cocayhoala-workshop/issues
[HTML5-shield]: https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white
[HTML5-url]: https://developer.mozilla.org/docs/Web/HTML
[CSS3-shield]: https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white
[CSS3-url]: https://developer.mozilla.org/docs/Web/CSS
[JS-shield]: https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=white
[JS-url]: https://developer.mozilla.org/docs/Web/JavaScript
