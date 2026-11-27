import { useState } from 'react'
import { Check, CreditCard, LockKeyhole, Smartphone } from 'lucide-react'
import './DemoPaymentPanel.css'

export function DemoPaymentPanel({ amount, booking, onPay }) {
  const [method, setMethod] = useState('demo_card')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 450))
    const result = onPay(booking.id, method)
    setProcessing(false)
    if (result.error) setError(result.error)
  }

  if (booking.paymentStatus === 'paid') {
    return (
      <section className="demo-payment-card payment-complete" aria-live="polite">
        <div className="payment-panel-title">
          <span className="payment-status-icon"><Check size={18} /></span>
          <div><h2>Payment complete</h2><p>Your demo payment was recorded successfully.</p></div>
        </div>
        <div className="payment-reference"><span>Demo payment reference</span><strong>{booking.paymentReference}</strong></div>
        <p className="demo-payment-notice">No real money was charged. Paystack can be connected here during the backend phase.</p>
      </section>
    )
  }

  return (
    <section className="demo-payment-card">
      <div className="payment-panel-title">
        <span className="payment-status-icon"><LockKeyhole size={17} /></span>
        <div><h2>Complete your payment</h2><p>Your reservation confirms once the demo payment succeeds.</p></div>
      </div>
      <form onSubmit={submit}>
        <fieldset className="payment-methods">
          <legend>Choose a demo payment method</legend>
          <label className={method === 'demo_card' ? 'payment-method selected' : 'payment-method'}>
            <input type="radio" name="payment-method" value="demo_card" checked={method === 'demo_card'} onChange={() => setMethod('demo_card')} />
            <CreditCard size={17} /><span><strong>Demo card</strong><small>Simulated card checkout</small></span>
          </label>
          <label className={method === 'demo_transfer' ? 'payment-method selected' : 'payment-method'}>
            <input type="radio" name="payment-method" value="demo_transfer" checked={method === 'demo_transfer'} onChange={() => setMethod('demo_transfer')} />
            <Smartphone size={17} /><span><strong>Demo transfer</strong><small>Simulated bank transfer</small></span>
          </label>
        </fieldset>
        <p className="demo-payment-notice">Demo only — no card or bank details are requested, and no real payment is made.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-dark payment-submit" type="submit" disabled={processing}>
          {processing ? 'Processing demo payment…' : `Pay ${amount} (demo)`}
          {!processing && <LockKeyhole size={15} />}
        </button>
      </form>
    </section>
  )
}
