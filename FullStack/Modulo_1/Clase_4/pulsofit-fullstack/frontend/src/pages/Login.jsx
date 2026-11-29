function Login() {
  return (
    <section className="login-page">
      <p className="section-heading__eyebrow">Qué bueno verte</p>
      <h2 className="section-heading__title">Bienvenido <span>de vuelta</span></h2>
      <form className="login-form">
        <label className="form-label">
          Correo
          <input type="email" className="form-input" />
        </label>
        <label className="form-label form-label--spaced">
          Contraseña
          <input type="password" className="form-input" />
        </label>
        <button type="button" disabled className="button button--disabled login-form__submit">
          Ingresar (llega en el Módulo 2)
        </button>
      </form>
    </section>
  );
}

export default Login;