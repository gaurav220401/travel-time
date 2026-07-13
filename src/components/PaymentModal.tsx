import React, { useState, useEffect } from 'react';
import { X, CreditCard, ShieldCheck, Lock, Smartphone, RefreshCw, CheckCircle2 } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  customerName: string;
  itemTitle: string;
  onPaymentSuccess: (paymentDetails: { method: string; transactionId: string }) => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  totalAmount,
  customerName,
  itemTitle,
  onPaymentSuccess,
}: PaymentModalProps) {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking'>('upi');
  const [processing, setProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);

  // Card details states
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState(customerName || '');

  // UPI details states
  const [upiId, setUpiId] = useState('');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr'>('qr');

  // Validation state
  const [validationError, setValidationError] = useState('');

  // Auto processing step updates
  useEffect(() => {
    let interval: any;
    if (processing) {
      interval = setInterval(() => {
        setProcessingStep((prev) => {
          if (prev >= 2) {
            clearInterval(interval);
            // Complete payment
            setTimeout(() => {
              const txId = 'TXN-' + Math.floor(1000000000 + Math.random() * 9000000000);
              onPaymentSuccess({
                method: paymentMethod === 'card' ? 'Visa Card' : paymentMethod === 'upi' ? `UPI (${selectedUpiApp.toUpperCase()})` : 'Net Banking',
                transactionId: txId
              });
              setProcessing(false);
            }, 800);
            return prev;
          }
          return prev + 1;
        });
      } , 1200);
    }
    return () => clearInterval(interval);
  }, [processing, paymentMethod, selectedUpiApp, onPaymentSuccess]);

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        return setValidationError('Please enter a valid 16-digit card number.');
      }
      if (!cardExpiry.includes('/') || cardExpiry.length < 5) {
        return setValidationError('Please enter a valid card expiry (MM/YY).');
      }
      if (cardCvv.length < 3) {
        return setValidationError('Please enter a valid 3-digit CVV code.');
      }
      if (!cardName.trim()) {
        return setValidationError('Please enter the cardholder name.');
      }
    } else if (paymentMethod === 'upi') {
      if (selectedUpiApp !== 'qr' && (!upiId.trim() || !upiId.includes('@'))) {
        return setValidationError('Please enter a valid UPI ID (e.g. name@okhdfcbank).');
      }
    }

    // Trigger processing
    setProcessingStep(0);
    setProcessing(true);
  };

  const handleCardNumberChange = (val: string) => {
    // Format card number with spaces (1234 5678 1234 5678)
    const sanitized = val.replace(/\D/g, '');
    const formatted = sanitized.match(/.{1,4}/g)?.join(' ') || sanitized;
    setCardNumber(formatted.slice(0, 19));
  };

  const handleExpiryChange = (val: string) => {
    // Format expiry MM/YY
    const sanitized = val.replace(/\D/g, '');
    let formatted = sanitized;
    if (sanitized.length > 2) {
      formatted = sanitized.slice(0, 2) + '/' + sanitized.slice(2, 4);
    }
    setCardExpiry(formatted.slice(0, 5));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Gateway Header */}
        <div className="bg-slate-900 text-white p-5 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest bg-emerald-600 px-2 py-0.5 rounded-sm">
              Secured
            </span>
            <span className="text-sm font-sans font-bold tracking-tight text-slate-300">
              Razorpay Checkout
            </span>
          </div>
          {!processing && (
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Amount bar */}
        <div className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex justify-between items-center shrink-0">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Travel Time Booking</p>
            <h4 className="font-bold text-slate-800 text-sm mt-1 truncate max-w-[200px] sm:max-w-xs">{itemTitle}</h4>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Total Fares</p>
            <p className="text-lg font-extrabold text-emerald-700 font-mono mt-1">₹{totalAmount.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Processing State Overlay */}
        {processing ? (
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-6 min-h-[350px]">
            <div className="p-4 bg-emerald-50 text-emerald-600 rounded-full animate-spin-slow shadow-xs">
              <RefreshCw className="w-10 h-10" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">
                {processingStep === 0 && 'Connecting Bank Server...'}
                {processingStep === 1 && 'Authorizing Transaction...'}
                {processingStep === 2 && 'Confirming Seat Booking...'}
              </h3>
              <p className="text-slate-500 text-xs">
                Please do not refresh the page or click back button. Secure handshake in progress.
              </p>
            </div>

            {/* Simulated steps */}
            <div className="flex gap-2.5">
              <span className={`w-3.5 h-3.5 rounded-full ${processingStep >= 0 ? 'bg-emerald-600' : 'bg-slate-200'}`}></span>
              <span className={`w-3.5 h-3.5 rounded-full ${processingStep >= 1 ? 'bg-emerald-600' : 'bg-slate-200'}`}></span>
              <span className={`w-3.5 h-3.5 rounded-full ${processingStep >= 2 ? 'bg-emerald-600' : 'bg-slate-200'}`}></span>
            </div>
          </div>
        ) : (
          /* Normal Payment Forms */
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {validationError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2.5 rounded-xl text-xs font-semibold">
                ⚠ {validationError}
              </div>
            )}

            {/* Payment Method Selector Grid */}
            <div className="grid grid-cols-3 gap-2 shrink-0">
              <button
                type="button"
                onClick={() => { setPaymentMethod('upi'); setValidationError(''); }}
                className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'upi'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                UPI / QR
              </button>
              <button
                type="button"
                onClick={() => { setPaymentMethod('card'); setValidationError(''); }}
                className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'card'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Debit/Credit Card
              </button>
              <button
                type="button"
                onClick={() => { setPaymentMethod('netbanking'); setValidationError(''); }}
                className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Lock className="w-4 h-4" />
                Net Banking
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              
              {/* CARD PAYMENT INTERACTIVE FORM */}
              {paymentMethod === 'card' && (
                <div className="space-y-4 animate-fade-in">
                  
                  {/* Virtual Card Graphic */}
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl space-y-6 shadow-md shadow-slate-900/10 font-mono relative overflow-hidden">
                    <div className="absolute right-0 bottom-0 opacity-10 font-sans font-black text-6xl leading-none italic uppercase">
                      VISA
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Travel Stay VIP Card</span>
                      <CreditCard className="w-6 h-6 text-slate-300" />
                    </div>
                    
                    <p className="text-lg tracking-widest font-semibold">{cardNumber || '•••• •••• •••• ••••'}</p>
                    
                    <div className="flex justify-between text-xs">
                      <div>
                        <p className="text-[9px] text-slate-500 uppercase">Cardholder</p>
                        <p className="font-semibold truncate max-w-[150px]">{cardName || 'YOUR FULL NAME'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-slate-500 uppercase">Expires</p>
                        <p className="font-semibold">{cardExpiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Card Entry Fields */}
                  <div className="space-y-3.5">
                    {/* Card Number */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Card Number</label>
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-slate-800 font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Expiry */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => handleExpiryChange(e.target.value)}
                          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-slate-800 font-mono"
                        />
                      </div>

                      {/* CVV */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">CVV Code</label>
                        <input
                          type="password"
                          placeholder="•••"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-slate-800 font-mono"
                        />
                      </div>
                    </div>

                    {/* Card Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Card Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Gaurav Haldar"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-slate-800"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* UPI PAYMENT INTERACTIVE FORM */}
              {paymentMethod === 'upi' && (
                <div className="space-y-4 animate-fade-in">
                  {/* Select UPI Mode */}
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <button
                      type="button"
                      onClick={() => { setSelectedUpiApp('qr'); setValidationError(''); }}
                      className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 ${
                        selectedUpiApp === 'qr' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      Show QR
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSelectedUpiApp('gpay'); setValidationError(''); }}
                      className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 ${
                        selectedUpiApp === 'gpay' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="font-sans font-extrabold text-blue-600">G</span>
                      GPay
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSelectedUpiApp('phonepe'); setValidationError(''); }}
                      className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 ${
                        selectedUpiApp === 'phonepe' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="font-sans font-extrabold text-purple-600">P</span>
                      PhonePe
                    </button>
                    <button
                      type="button"
                      onClick={() => { setSelectedUpiApp('paytm'); setValidationError(''); }}
                      className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 ${
                        selectedUpiApp === 'paytm' ? 'bg-emerald-50 border-emerald-500 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <span className="font-sans font-extrabold text-sky-600">Py</span>
                      Paytm
                    </button>
                  </div>

                  {/* QR CODE DISPLAY */}
                  {selectedUpiApp === 'qr' ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center space-y-4 max-w-xs mx-auto">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Scan QR with BHIM / GPay / PhonePe</p>
                      
                      {/* Generated QR Code Simulated box */}
                      <div className="w-44 h-44 bg-white border border-slate-200 rounded-xl p-3 mx-auto shadow-xs flex items-center justify-center relative">
                        <img 
                          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=traveltime@upi%26pn=Travel%20Time%20Tours%26am=18500%26cu=INR" 
                          alt="Simulated Razorpay BHIM UPI payment QR code"
                          className="w-full h-full"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-1 rounded-md shadow-md border font-sans font-bold text-[9px] text-emerald-700">
                          UPI
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 font-medium">
                        Automatically recognizes ₹{totalAmount.toLocaleString('en-IN')} amount. Complete scanning to trigger seat reservations.
                      </p>
                    </div>
                  ) : (
                    /* Text ID Entry Field */
                    <div className="space-y-1.5 animate-fade-in">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        Enter your UPI ID / VPA
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="e.g. name@okhdfcbank"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-emerald-600 font-mono"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400">
                        You will receive a notification request on your {selectedUpiApp.toUpperCase()} app. Approve to pay securely.
                      </p>
                    </div>
                  )}

                </div>
              )}

              {/* NET BANKING INTERACTIVE FORM */}
              {paymentMethod === 'netbanking' && (
                <div className="space-y-4 animate-fade-in">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Select Your Bank</p>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                    <label className="flex items-center gap-3 p-3.5 bg-slate-50 border rounded-xl hover:bg-slate-100 cursor-pointer">
                      <input type="radio" name="bank" defaultChecked className="accent-emerald-600" />
                      <span>State Bank of India (SBI)</span>
                    </label>
                    <label className="flex items-center gap-3 p-3.5 bg-slate-50 border rounded-xl hover:bg-slate-100 cursor-pointer">
                      <input type="radio" name="bank" className="accent-emerald-600" />
                      <span>HDFC Bank</span>
                    </label>
                    <label className="flex items-center gap-3 p-3.5 bg-slate-50 border rounded-xl hover:bg-slate-100 cursor-pointer">
                      <input type="radio" name="bank" className="accent-emerald-600" />
                      <span>ICICI Bank</span>
                    </label>
                    <label className="flex items-center gap-3 p-3.5 bg-slate-50 border rounded-xl hover:bg-slate-100 cursor-pointer">
                      <input type="radio" name="bank" className="accent-emerald-600" />
                      <span>Axis Bank</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Security promise */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3 text-[11px] text-slate-400 font-semibold justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% 256-Bit SSL Secured Payment Connection</span>
              </div>

              {/* Main Submit Pay Button */}
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 rounded-xl text-sm flex justify-center items-center gap-2 shadow-md transition-all cursor-pointer mt-4"
              >
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>
                  {paymentMethod === 'upi' && selectedUpiApp === 'qr' ? 'Simulate Success QR Scan' : `Pay ₹${totalAmount.toLocaleString('en-IN')}`}
                </span>
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
