export default function Footer() {
  return (
    <footer>
      <div className="footer-wrapper">
        <a href="#">
          <img src="/assets/images/logo-footer.svg" alt="logo" className="footer-brand" width="130" />
        </a>

        <div className="social-link">
          <a href="#"><ion-icon name="logo-twitter"></ion-icon></a>
          <a href="#"><ion-icon name="logo-instagram"></ion-icon></a>
          <a href="#"><ion-icon name="logo-facebook"></ion-icon></a>
          <a href="#"><ion-icon name="logo-youtube"></ion-icon></a>
        </div>

        <p className="copyright">&copy; Copyright 2022 codewithsadee. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
