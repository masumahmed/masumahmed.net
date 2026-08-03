import "../styles/Footer.scss";

function Footer() {
  return (
    <>
      <div className="footer">
        <div className="links">
          <a href="https://github.com/masumahmed" target="__blank">
            github
          </a>
          <a href="https://leetcode.com/u/masumahmed/" target="__blank">
            leetcode
          </a>
          <a href="https://goodreads.com/masum-ahmed/" target="__blank">
            goodreads
          </a>
          <a href="https://linkedin.com/in/masum-ahmed" target="__blank">
            linkedin
          </a>
          <a href="/resume" target="__blank">
            resume
          </a>
        </div>
        <p>Made with 💜 and React by Masum Ahmed</p>
        <p>All rights reserved © masumahmed.net {new Date().getFullYear()}</p>
      </div>
    </>
  );
}

export default Footer;
