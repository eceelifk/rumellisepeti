import React from 'react';
import Input from '../ui/Input';

const CreditCardForm = ({ cardDetails, setCardDetails, errors = {} }) => {
    const handleChange = (e) => {
        let { name, value } = e.target;

        if (name === 'cardNumber') {
            
            const rawValue = value.replace(/\D/g, '').slice(0, 16);
          
            value = rawValue.replace(/(\d{4})/g, '$1 ').trim();
        } else if (name === 'expiryDate') {
           
            const rawValue = value.replace(/\D/g, '').slice(0, 4);
            if (rawValue.length >= 3) {
                value = rawValue.slice(0, 2) + '/' + rawValue.slice(2);
            } else {
                value = rawValue;
            }
        } else if (name === 'cvc') {
            value = value.replace(/\D/g, '').slice(0, 3);
        } else if (name === 'cardName') {
            value = value.toUpperCase(); 
        }

        setCardDetails(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="mt-6 p-5 bg-gray-50 rounded-xl border border-gray-200 animate-in slide-in-from-top-2 fade-in duration-300">
            <h4 className="font-semibold text-gray-900 border-b border-gray-200 pb-3 mb-4 flex items-center gap-2">
                <span>Kart Bilgileri</span>
            </h4>

            <div className="space-y-4">
                <Input
                    label="Kart Üzerindeki İsim"
                    name="cardName"
                    value={cardDetails.cardName}
                    onChange={handleChange}
                    error={errors.cardName}
                    placeholder="AD SOYAD"
                />

                <Input
                    label="Kart Numarası"
                    name="cardNumber"
                    value={cardDetails.cardNumber}
                    onChange={handleChange}
                    error={errors.cardNumber}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                />

                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Son Kullanma Tarihi"
                        name="expiryDate"
                        value={cardDetails.expiryDate}
                        onChange={handleChange}
                        error={errors.expiryDate}
                        placeholder="AA/YY"
                        maxLength={5}
                    />
                    <Input
                        label="Güvenlik Kodu (CVC)"
                        name="cvc"
                        value={cardDetails.cvc}
                        onChange={handleChange}
                        error={errors.cvc}
                        placeholder="***"
                        maxLength={3}
                        type="password" 
                    />
                </div>
            </div>
        </div>
    );
};

export default CreditCardForm;
