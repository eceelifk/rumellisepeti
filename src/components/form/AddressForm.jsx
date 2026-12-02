import React from 'react';
import Input from '../ui/Input';

const AddressForm = ({ address, setAddress, errors }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddress((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Teslimat ve Adres Bilgileri</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                    label="Ad *"
                    name="firstName"
                    value={address.firstName}
                    onChange={handleChange}
                    error={errors.firstName}
                    placeholder="Adınız"
                />
                <Input
                    label="Soyad *"
                    name="lastName"
                    value={address.lastName}
                    onChange={handleChange}
                    error={errors.lastName}
                    placeholder="Soyadınız"
                />
            </div>

            <Input
                label="Telefon *"
                name="phone"
                value={address.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="05XX XXX XX XX"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                    label="İl *"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    error={errors.city}
                    placeholder="Örn: İstanbul"
                />
                <Input
                    label="İlçe *"
                    name="district"
                    value={address.district}
                    onChange={handleChange}
                    error={errors.district}
                    placeholder="Örn: Silivri"
                />
                <Input
                    label="Mahalle *"
                    name="neighborhood"
                    value={address.neighborhood}
                    onChange={handleChange}
                    error={errors.neighborhood}
                    placeholder="Örn: Alibey Mah."
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Açık Adres *
                </label>
                <textarea
                    name="fullAddress"
                    value={address.fullAddress}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-ana-renk-500 focus:border-transparent outline-none ${
                        errors.fullAddress ? 'border-red-500 bg-red-50' : 'border-gray-300'
                    }`}
                    placeholder="Cadde, sokak, bina no, kat, daire..."
                    rows="3"
                />
                {errors.fullAddress && (
                    <span className="text-sm text-red-500 mt-1 block">{errors.fullAddress}</span>
                )}
            </div>
        </div>
    );
};

export default AddressForm;
