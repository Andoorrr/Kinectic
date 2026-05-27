import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Mail, Lock, User, Terminal, ArrowRight, ChevronLeft,
  Eye, EyeOff, Phone, Heart, AlertTriangle, Zap, Crown, Check
} from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const CONDICIONES_SALUD = [
  'Hipertensión', 'Diabetes', 'Lesión de rodilla', 'Lesión de espalda',
  'Lesión de hombro', 'Problemas cardíacos', 'Asma', 'Embarazo',
  'Osteoporosis', 'Artritis',
]

const OBJETIVOS = [
  'Pérdida de grasa', 'Ganancia muscular', 'Resistencia cardiovascular',
  'Fuerza máxima', 'Rehabilitación', 'Mantenimiento general',
]

const soft = [0.25, 0.46, 0.45, 0.94]

const STATS = [
  { val: '500+', label: 'Atletas activos' },
  { val: '98%',  label: 'Adherencia' },
  { val: '3',    label: 'Sedes en Lima' },
  { val: 'S/89', label: 'Desde / mes' },
]

export default function AuthPage() {
  const navigate = useNavigate()
  const [isLogin, setIsLogin]           = useState(true)
  const [step, setStep]                 = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError]               = useState('')
  const [isLoading, setIsLoading]       = useState(false)

  const [loginData, setLoginData] = useState({
    email: 'athlete@kinetic.io',
    password: 'precision2026',
    rememberMe: true,
  })

  const [registerData, setRegisterData] = useState({
    nombre: '', apellido: '', email: '', telefono: '',
    password: '', confirmPassword: '',
    tipoMembresia: '',
    condiciones: [], otrasCondiciones: '',
    objetivo: '', nivelActividad: '', peso: '', altura: '',
  })

  const setLogin    = (v) => { setLoginData({ ...loginData, ...v }) }
  const setRegister = (v) => { setRegisterData({ ...registerData, ...v }) }

  const handleLoginChange    = (e) => { setLogin({ [e.target.name]: e.target.value }); setError('') }
  const handleRegisterChange = (e) => { setRegister({ [e.target.name]: e.target.value }); setError('') }

  const toggleCondicion = (c) => {
    const existe = registerData.condiciones.includes(c)
    setRegister({ condiciones: existe ? registerData.condiciones.filter((x) => x !== c) : [...registerData.condiciones, c] })
  }

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    if (!loginData.email)    return setError('Por favor ingresa tu correo.')
    if (!loginData.password) return setError('Por favor ingresa tu contraseña.')
    setIsLoading(true)
    setTimeout(() => { setIsLoading(false); navigate('/') }, 1000)
  }

  const handleNextStep = () => {
    setError('')
    if (step === 1) {
      if (!registerData.nombre)  return setError('El nombre es obligatorio.')
      if (!registerData.apellido) return setError('El apellido es obligatorio.')
      if (!registerData.email.includes('@')) return setError('Email no válido.')
      if (!registerData.telefono) return setError('El teléfono es obligatorio.')
      if (registerData.password.length < 6) return setError('Mínimo 6 caracteres.')
      if (registerData.password !== registerData.confirmPassword) return setError('Las contraseñas no coinciden.')
    }
    if (step === 2 && !registerData.tipoMembresia) return setError('Selecciona una membresía.')
    setStep(step + 1)
  }

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    if (!registerData.objetivo)       return setError('Selecciona tu objetivo principal.')
    if (!registerData.nivelActividad) return setError('Selecciona tu nivel de actividad.')
    setIsLoading(true)
    setTimeout(() => { setIsLoading(false); navigate('/') }, 1200)
  }

  const handleQuickDemo  = () => { setIsLoading(true); setTimeout(() => navigate('/'), 800) }
  const switchToLogin    = () => { setIsLogin(true);  setError('') }
  const switchToRegister = () => { setIsLogin(false); setError(''); setStep(1) }

  const inputLight   = "bg-transparent border-none outline-none w-full text-neutral-900 text-sm placeholder-neutral-400 focus:outline-none focus:ring-0"
  const wrapperLight = "flex items-center bg-neutral-50 border border-neutral-200 hover:border-neutral-300 focus-within:border-neutral-800 focus-within:bg-white rounded-xl px-4 py-3.5 transition-all duration-200"

  const showTabs = isLogin || (!isLogin && step === 1)

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        .auth-root, .auth-root * { font-family: 'Inter', sans-serif !important; }
      `}</style>

      <div className="auth-root min-h-screen flex flex-col bg-white">

        {/* ── Top bar ── */}
        <header className="flex items-center justify-between px-6 lg:px-10 h-16 border-b border-neutral-100 shrink-0 z-10">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
          >
            <ChevronLeft size={15} strokeWidth={2} />
            Inicio
          </button>

          <button
            onClick={() => navigate('/')}
            className="font-black text-lg tracking-[0.2em] text-neutral-900 hover:text-brand transition-colors cursor-pointer"
          >
            KINETIC
          </button>

          <button
            onClick={handleQuickDemo}
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 border border-neutral-200 hover:border-neutral-400 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
          >
            <Terminal size={12} /> Demo
          </button>
        </header>

        {/* ── Split layout ── */}
        <div className="flex-1 grid lg:grid-cols-2">

          {/* LEFT — dark brand panel */}
          <div className="hidden lg:flex flex-col justify-between bg-[#0a0a0a] p-14 relative overflow-hidden">

            {/* Decorative giant text */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 leading-none select-none pointer-events-none font-black text-white/[0.03] uppercase"
              style={{ fontSize: '11rem', letterSpacing: '-0.04em', lineHeight: 0.85 }}
            >
              KIN<br />ETIC
            </div>

            {/* Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-brand/8 rounded-full blur-[130px] pointer-events-none" />

            {/* Corner brackets */}
            <div className="absolute top-8 left-8  w-5 h-5 border-t border-l border-brand/40 pointer-events-none" />
            <div className="absolute top-8 right-8 w-5 h-5 border-t border-r border-brand/40 pointer-events-none" />
            <div className="absolute bottom-8 left-8  w-5 h-5 border-b border-l border-brand/40 pointer-events-none" />
            <div className="absolute bottom-8 right-8 w-5 h-5 border-b border-r border-brand/40 pointer-events-none" />

            {/* Status badge */}
            <div className="relative z-10 flex items-center gap-2 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              <span className="text-[10px] font-medium text-brand/80 uppercase tracking-[0.2em]">Sistema activo v2.5</span>
            </div>

            {/* Headline */}
            <div className="relative z-10 space-y-5">
              <h2
                className="font-black text-white uppercase leading-[0.9]"
                style={{ fontSize: 'clamp(3rem, 4.5vw, 4.5rem)' }}
              >
                SUPERA<br />TUS<br />
                <span className="text-brand">BIOMÉTRICOS.</span>
              </h2>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-[280px]">
                Plataforma de entrenamiento con IA adaptativa y telemetría de rendimiento en tiempo real.
              </p>
            </div>

            {/* Stats */}
            <div className="relative z-10">
              <div className="h-px bg-neutral-800 mb-7" />
              <div className="grid grid-cols-2 gap-6">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-brand leading-none">{s.val}</div>
                    <div className="text-[10px] font-medium text-neutral-600 uppercase tracking-widest mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — white form panel */}
          <div className="flex flex-col bg-white overflow-y-auto">
            <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-14">
              <div className="w-full max-w-[400px]">

                {/* Tab toggle */}
                <AnimatePresence>
                  {showTabs && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="flex p-1 bg-neutral-100 rounded-2xl mb-8"
                    >
                      <button
                        onClick={switchToLogin}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer
                          ${isLogin ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400 hover:text-neutral-600'}`}
                      >
                        Iniciar Sesión
                      </button>
                      <button
                        onClick={switchToRegister}
                        className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer
                          ${!isLogin ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-400 hover:text-neutral-600'}`}
                      >
                        Registrarse
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Progress for steps 2-3 */}
                {!isLogin && step > 1 && (
                  <div className="mb-8">
                    <div className="flex justify-between text-xs text-neutral-400 mb-2 font-medium">
                      <span>Paso {step} de 3</span>
                      <span>{step === 2 ? 'Membresía' : 'Perfil Médico'}</span>
                    </div>
                    <div className="h-px bg-neutral-200 rounded overflow-hidden">
                      <motion.div
                        className="h-full bg-neutral-900"
                        initial={{ width: step === 2 ? '33%' : '66%' }}
                        animate={{ width: step === 2 ? '66%' : '100%' }}
                        transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                      />
                    </div>
                  </div>
                )}

                <AnimatePresence mode="wait">

                  {/* ─── LOGIN ─── */}
                  {isLogin && (
                    <motion.div
                      key="login"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: soft }}
                      className="space-y-6"
                    >
                      <div>
                        <h2 className="text-3xl font-bold text-neutral-900">Bienvenido de vuelta</h2>
                        <p className="text-sm text-neutral-500 mt-1">Ingresa tus credenciales para continuar.</p>
                      </div>

                      {error && <ErrorBox message={error} />}

                      <form onSubmit={handleLoginSubmit} className="space-y-4">
                        <Field label="Correo electrónico">
                          <div className={wrapperLight}>
                            <Mail size={15} className="text-neutral-400 mr-3 shrink-0" />
                            <input type="email" name="email" value={loginData.email}
                              onChange={handleLoginChange} className={inputLight}
                              placeholder="athlete@kinetic.io" required />
                          </div>
                        </Field>

                        <Field label="Contraseña">
                          <div className={`${wrapperLight} relative`}>
                            <Lock size={15} className="text-neutral-400 mr-3 shrink-0" />
                            <input type={showPassword ? 'text' : 'password'} name="password"
                              value={loginData.password} onChange={handleLoginChange}
                              className={`${inputLight} pr-8`} placeholder="••••••••" required />
                            <button type="button" onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer">
                              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                        </Field>

                        <div className="flex items-center justify-between pt-1">
                          <label className="flex items-center gap-2 cursor-pointer group">
                            <input type="checkbox" checked={loginData.rememberMe}
                              onChange={(e) => setLogin({ rememberMe: e.target.checked })}
                              className="h-4 w-4 rounded border-neutral-300 accent-brand cursor-pointer" />
                            <span className="text-sm text-neutral-500 group-hover:text-neutral-700 transition-colors">
                              Recordarme
                            </span>
                          </label>
                          <button type="button" className="text-sm text-brand hover:underline cursor-pointer font-medium">
                            ¿Olvidaste tu contraseña?
                          </button>
                        </div>

                        <BtnPrimary isLoading={isLoading} label="Iniciar Sesión" />
                      </form>
                    </motion.div>
                  )}

                  {/* ─── PASO 1: Datos personales ─── */}
                  {!isLogin && step === 1 && (
                    <motion.div
                      key="reg-1"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: soft }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-3xl font-bold text-neutral-900">Crea tu cuenta</h2>
                        <p className="text-sm text-neutral-500 mt-1">Comienza tu evolución hoy.</p>
                      </div>

                      {error && <ErrorBox message={error} />}

                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="Nombre">
                            <div className={wrapperLight}>
                              <User size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                              <input type="text" name="nombre" value={registerData.nombre}
                                onChange={handleRegisterChange} className={inputLight} placeholder="Juan" />
                            </div>
                          </Field>
                          <Field label="Apellido">
                            <div className={wrapperLight}>
                              <User size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                              <input type="text" name="apellido" value={registerData.apellido}
                                onChange={handleRegisterChange} className={inputLight} placeholder="Pérez" />
                            </div>
                          </Field>
                        </div>

                        <Field label="Correo electrónico">
                          <div className={wrapperLight}>
                            <Mail size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                            <input type="email" name="email" value={registerData.email}
                              onChange={handleRegisterChange} className={inputLight} placeholder="athlete@kinetic.io" />
                          </div>
                        </Field>

                        <Field label="Teléfono">
                          <div className={wrapperLight}>
                            <Phone size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                            <input type="tel" name="telefono" value={registerData.telefono}
                              onChange={handleRegisterChange} className={inputLight} placeholder="999 999 999" />
                          </div>
                        </Field>

                        <div className="grid grid-cols-2 gap-3">
                          <Field label="Contraseña">
                            <div className={wrapperLight}>
                              <Lock size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                              <input type="password" name="password" value={registerData.password}
                                onChange={handleRegisterChange} className={inputLight} placeholder="••••••" />
                            </div>
                          </Field>
                          <Field label="Confirmar">
                            <div className={wrapperLight}>
                              <Lock size={14} className="text-neutral-400 mr-2.5 shrink-0" />
                              <input type="password" name="confirmPassword" value={registerData.confirmPassword}
                                onChange={handleRegisterChange} className={inputLight} placeholder="••••••" />
                            </div>
                          </Field>
                        </div>
                      </div>

                      <BtnPrimary label="Continuar" onClick={handleNextStep} icon={<ArrowRight size={15} />} />
                    </motion.div>
                  )}

                  {/* ─── PASO 2: Membresía ─── */}
                  {!isLogin && step === 2 && (
                    <motion.div
                      key="reg-2"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: soft }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-3xl font-bold text-neutral-900">Elige tu plan</h2>
                        <p className="text-sm text-neutral-500 mt-1">Selecciona el que mejor se adapte a ti.</p>
                      </div>

                      {error && <ErrorBox message={error} />}

                      <div className="space-y-3">
                        {[
                          { tipo: 'ESSENTIAL', precio: 89, icon: Zap,   desc: 'Acceso a 1 sede + herramientas básicas', gold: false },
                          { tipo: 'SIGNATURE', precio: 149, icon: Crown, desc: 'Acceso a 4 sedes + IA prioritaria + Sauna + Kitchen', gold: true, tag: 'Recomendado' },
                        ].map((plan) => {
                          const Icon = plan.icon
                          const sel  = registerData.tipoMembresia === plan.tipo
                          return (
                            <button key={plan.tipo} type="button"
                              onClick={() => setRegister({ tipoMembresia: plan.tipo })}
                              className={`w-full p-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer relative
                                ${sel
                                  ? plan.gold ? 'border-yellow-400 bg-yellow-50' : 'border-brand bg-brand/5'
                                  : 'border-neutral-200 bg-neutral-50 hover:border-neutral-300'
                                }`}
                            >
                              {plan.tag && (
                                <span className="absolute top-3.5 right-3.5 text-[10px] font-semibold text-yellow-700 bg-yellow-100 border border-yellow-200 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                  {plan.tag}
                                </span>
                              )}
                              <div className="flex items-center gap-3 mb-1.5">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0
                                  ${plan.gold ? 'bg-yellow-100 text-yellow-600' : 'bg-brand/10 text-brand'}`}>
                                  <Icon size={17} />
                                </div>
                                <div>
                                  <p className={`text-xs font-bold uppercase tracking-widest ${plan.gold ? 'text-yellow-600' : 'text-brand'}`}>
                                    {plan.tipo}
                                  </p>
                                  <p className="text-xl font-bold text-neutral-900 leading-tight">
                                    S/ {plan.precio}<span className="text-neutral-400 text-xs font-normal">/mes</span>
                                  </p>
                                </div>
                              </div>
                              <p className="text-sm text-neutral-500 pl-12">{plan.desc}</p>
                              {sel && (
                                <div className={`absolute right-4 bottom-4 w-5 h-5 rounded-full flex items-center justify-center
                                  ${plan.gold ? 'bg-yellow-400' : 'bg-brand'}`}>
                                  <Check size={11} strokeWidth={3} className="text-black" />
                                </div>
                              )}
                            </button>
                          )
                        })}
                      </div>

                      <div className="flex gap-3">
                        <BtnSecondary label="Atrás" onClick={() => setStep(1)} />
                        <BtnPrimary label="Continuar" onClick={handleNextStep} icon={<ArrowRight size={15} />} flex />
                      </div>
                    </motion.div>
                  )}

                  {/* ─── PASO 3: Perfil médico ─── */}
                  {!isLogin && step === 3 && (
                    <motion.div
                      key="reg-3"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25, ease: soft }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-3xl font-bold text-neutral-900">Perfil de salud</h2>
                        <p className="text-sm text-neutral-500 mt-1">Personalizamos tu entrenamiento de forma segura.</p>
                      </div>

                      {error && <ErrorBox message={error} />}

                      <div className="flex items-start gap-2.5 p-3.5 bg-amber-50 border border-amber-200 rounded-xl">
                        <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-700 leading-relaxed">
                          Tus datos médicos son confidenciales y solo se usan para personalizar tu experiencia.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="flex items-center gap-1.5 text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2">
                            <Heart size={11} className="text-brand" /> Condiciones de salud (opcional)
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {CONDICIONES_SALUD.map((c) => {
                              const on = registerData.condiciones.includes(c)
                              return (
                                <button key={c} type="button" onClick={() => toggleCondicion(c)}
                                  className={`px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer border
                                    ${on ? 'border-brand bg-brand/5 text-brand' : 'border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-300'}`}>
                                  {on && <Check size={10} className="inline mr-1.5" strokeWidth={3} />}{c}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <Field label="Otras condiciones (opcional)">
                          <div className={`${`flex items-center bg-neutral-50 border border-neutral-200 hover:border-neutral-300 focus-within:border-neutral-800 focus-within:bg-white rounded-xl px-4 py-3.5 transition-all`}`}>
                            <input type="text" name="otrasCondiciones" value={registerData.otrasCondiciones}
                              onChange={handleRegisterChange} className={inputLight}
                              placeholder="Ej: alergia al látex, operación reciente..." />
                          </div>
                        </Field>

                        <div className="grid grid-cols-2 gap-3">
                          <Field label="Peso (kg)">
                            <div className={wrapperLight}>
                              <input type="number" name="peso" value={registerData.peso}
                                onChange={handleRegisterChange} className={inputLight} placeholder="75" min="30" max="300" />
                            </div>
                          </Field>
                          <Field label="Altura (cm)">
                            <div className={wrapperLight}>
                              <input type="number" name="altura" value={registerData.altura}
                                onChange={handleRegisterChange} className={inputLight} placeholder="175" min="100" max="250" />
                            </div>
                          </Field>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2 block">
                            Objetivo principal *
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {OBJETIVOS.map((obj) => {
                              const on = registerData.objetivo === obj
                              return (
                                <button key={obj} type="button" onClick={() => setRegister({ objetivo: obj })}
                                  className={`px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-all cursor-pointer border
                                    ${on ? 'border-brand bg-brand/5 text-brand' : 'border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-300'}`}>
                                  {on && <Check size={10} className="inline mr-1.5" strokeWidth={3} />}{obj}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-2 block">
                            Nivel de actividad *
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {['Sedentario', 'Principiante', 'Intermedio', 'Avanzado', 'Élite'].map((nivel) => {
                              const on = registerData.nivelActividad === nivel
                              return (
                                <button key={nivel} type="button" onClick={() => setRegister({ nivelActividad: nivel })}
                                  className={`px-2 py-2.5 rounded-xl text-center text-sm font-medium transition-all cursor-pointer border
                                    ${on ? 'border-brand bg-brand/5 text-brand' : 'border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-300'}`}>
                                  {nivel}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </div>

                      <form onSubmit={handleRegisterSubmit} className="flex gap-3">
                        <BtnSecondary label="Atrás" onClick={() => setStep(2)} />
                        <BtnPrimary label="Crear cuenta" type="submit" isLoading={isLoading}
                          icon={<Check size={15} strokeWidth={2.5} />} flex />
                      </form>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>

            {/* Footer strip */}
            <div className="px-6 py-5 border-t border-neutral-100 text-center shrink-0">
              <span className="text-xs text-neutral-400">© 2026 Kinetic Performance · Lima, Perú</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ── Sub-componentes ──

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-neutral-600 uppercase tracking-wider block">{label}</label>
      {children}
    </div>
  )
}

function ErrorBox({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2.5 p-3.5 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl"
    >
      <span className="text-base leading-none">⚠</span> {message}
    </motion.div>
  )
}

function BtnPrimary({ label, onClick, type = 'button', isLoading, icon, flex = false }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isLoading}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`${flex ? 'flex-1' : 'w-full'} bg-brand text-black font-bold text-sm py-4 px-6 rounded-xl hover:bg-brand-dim transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60`}
    >
      {isLoading
        ? <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
        : <>{label}{icon}</>
      }
    </motion.button>
  )
}

function BtnSecondary({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 border border-neutral-200 text-neutral-600 font-semibold text-sm py-4 px-6 rounded-xl hover:border-neutral-300 hover:text-neutral-900 transition-all cursor-pointer"
    >
      {label}
    </button>
  )
}
