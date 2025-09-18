'use client';
import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import DashboardLayout from '@/layouts/DashboardLayout';
import Button from '@/components/ui/Button';
import { ContactFull, IdentityType, Salutation } from '@/types/master/contact';
import { useAuth } from '@/context/AuthContext';
import { FiArrowLeft } from 'react-icons/fi';
import Select, { SelectOption } from '@/components/ui/Select';
import { toastDanger, toastSuccess } from '@/lib/sweetAlert';
import { regionalService } from '@/lib/api/master/regional';
import { Country, District, Province, Regency, Village } from '@/types/master/regional';
import { contactService } from '@/lib/api/master/contact';

export default function CreateContactPage() {
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<ContactFull>>({
    saluation: 'Tuan',
    name: '',
    company: '',
    phone: '',
    secondary_phone: '',
    fax: '',
    email: '',
    is_active: true,
    types: [],
    detail: {
      identity_type: '',
      identity_number: '',
      npwp: '',
      country_code: '',
      province_code: '',
      regency_code: '',
      district_code: '',
      village_code: '',
      address: ''
    }
  });

  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [regencies, setRegencies] = useState<Regency[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);

  const { token } = useAuth();
  const router = useRouter();

  const contactTypes = [
    { code: 'vendor', name: 'Vendor' },
    { code: 'customer', name: 'Customer' },
    { code: 'employee', name: 'Karyawan' },
    { code: 'other', name: 'Lainnya' }
  ];

  const saluations: Salutation[] = ['Tuan', 'Nyonya', 'Nona'];
  const saluationOptions: SelectOption[] = saluations.map(vendor => ({
      label: vendor,
      value: vendor
    }));

  const identityTypes: IdentityType[] = ['KTP', 'Passport', 'SIM', 'Lainnya'];
  const identityTypeOptions: SelectOption[] = identityTypes.map(vendor => ({
    label: vendor,
    value: vendor
  }));

  const countryOptions: SelectOption[] = countries.map(country => ({
    label: country.name,
    value: country.code
  }));
  const provinceOptions: SelectOption[] = provinces.map(province => ({
    label: province.name,
    value: province.code
  }));
  const regencyOptions: SelectOption[] = regencies.map(regency => ({
    label: regency.name,
    value: regency.code
  }));
  const districtOptions: SelectOption[] = districts.map(district => ({
    label: district.name,
    value: district.code
  }));
  const villageOptions: SelectOption[] = villages.map(village => ({
    label: village.name,
    value: village.code
  }));

  const fetchCountry = useCallback(async () => {
    setCountries([]);
    setProvinces([]);
    setRegencies([]);
    setDistricts([]);
    setVillages([]);
    
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        country_code: '',
        province_code: '',
        regency_code: '',
        district_code: '',
        village_code: ''
      }
    }));
    
    try {
      setLoading(true)
      const response = await regionalService.getCountries(token?.access_token || '');
      if (response) setCountries(response);
    } catch (error) {
      console.error('error fetch country', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const fetchProvince = useCallback(async (countryCode: string) => {
    setProvinces([]);
    setRegencies([]);
    setDistricts([]);
    setVillages([]);
    
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        province_code: '',
        regency_code: '',
        district_code: '',
        village_code: ''
      }
    }));
    
    if (countryCode !== '') {
      try {
        setLoading(true)
        const response = await regionalService.getProvinces(countryCode, token?.access_token || '');
        if (response) setProvinces(response);
      } catch (error) {
        console.error('error fetch province', error)
      } finally {
        setLoading(false)
      }
    }
  }, [token]);

  const fetchRegency = useCallback(async (countryCode: string, provinceCode: string) => {
    setRegencies([]);
    setDistricts([]);
    setVillages([]);
    
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        regency_code: '',
        district_code: '',
        village_code: ''
      }
    }));
    
    try {
      setLoading(true)
      const response = await regionalService.getRegencies(countryCode, provinceCode, token?.access_token || '');
      if (response) setRegencies(response);
    } catch (error) {
      console.error('error fetch province', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const fetchDistrict = useCallback(async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string
  ) => {
    setDistricts([]);
    setVillages([]);
    
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        district_code: '',
        village_code: ''
      }
    }));
    
    try {
      setLoading(true)
      const response = await regionalService.getDistricts(countryCode, provinceCode, regencyCode, token?.access_token || '');
      if (response) setDistricts(response);
    } catch (error) {
      console.error('error fetch district', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const fetchVillage = useCallback(async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string,
    districtCode: string
  ) => {
    setVillages([]);
    
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        village_code: ''
      }
    }));
    
    try {
      setLoading(true)
      const response = await regionalService.getVillages(
        countryCode,
        provinceCode,
        regencyCode,
        districtCode,
        token?.access_token || ''
      );
      if (response) setVillages(response);
    } catch (error) {
      console.error('error fetch vilage', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const fetchContact = useCallback(async () => {
    setLoading(true);
    try {
      const response: ContactFull = await contactService.show(id, token?.access_token || '');
      setFormData(response);
      mappingRegional(response);
      response.types.forEach((type) => {
        initType(type.code);
      })
    } catch (error) {
      console.error('error fetch contact', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const mappingRegional = async (data: ContactFull) => {
    initProvinces(data.detail?.country_code || '');
    initRegencies(
      data.detail?.country_code || '',
      data.detail?.province_code || ''
    )
      initDistricts(
        data.detail?.country_code || '',
        data.detail?.province_code || '',
        data.detail?.regency_code || ''
      );
      initVillages(
        data.detail?.country_code || '',
        data.detail?.province_code || '',
        data.detail?.regency_code || '',
        data.detail?.district_code || ''
      );
  }

  const initProvinces = useCallback(async (countryCode: string) => {
    if (countryCode !== '') {
      try {
        setLoading(true)
        const response = await regionalService.getProvinces(countryCode, token?.access_token || '');
        if (response) setProvinces(response);
      } catch (error) {
        console.error('error fetch province', error)
      } finally {
        setLoading(false)
      }
    }
  }, [token]);

  const initRegencies = useCallback(async (countryCode: string, provinceCode: string) => {
    try {
      setLoading(true)
      const response = await regionalService.getRegencies(countryCode, provinceCode, token?.access_token || '');
      if (response) setRegencies(response);
    } catch (error) {
      console.error('error fetch province', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const initDistricts = useCallback(async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string
  ) => {    
    try {
      setLoading(true)
      const response = await regionalService.getDistricts(countryCode, provinceCode, regencyCode, token?.access_token || '');
      if (response) setDistricts(response);
    } catch (error) {
      console.error('error fetch district', error)
    } finally {
      setLoading(false)
    }
  }, [token]);

  const initVillages = useCallback(async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string,
    districtCode: string
  ) => {    
    try {
      setLoading(true)
      const response = await regionalService.getVillages(
        countryCode,
        provinceCode,
        regencyCode,
        districtCode,
        token?.access_token || ''
      );
      if (response) setVillages(response);
    } catch (error) {
      console.error('error fetch vilage', error)
    } finally {
      setLoading(false)
    }
  }, [token]);
  
  const initType = (typeCode: string) => {
    setSelectedTypes(prev => {
      const newTypes = prev.includes(typeCode)
        ? prev.filter(t => t !== typeCode)
        : [...prev, typeCode];
      
      return newTypes;
    });
  };
  
  // useEffect(() => {
  //   mappingRegional();
  // }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith('detail.')) {
      const detailField = name.split('.')[1] as keyof NonNullable<ContactFull['detail']>;
      setFormData(prev => ({
        ...prev,
        detail: {
          ...(prev.detail as NonNullable<ContactFull['detail']>),
          [detailField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSelectChange = (name: keyof ContactFull) => (value: string | number) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailSelectChange = (name: keyof NonNullable<ContactFull['detail']>) => (value: string | number) => {
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        [name]: value
      }
    }));
  };

  const handleSelectCountryChange = (value: string | number) => {
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        country_code: String(value)
      }
    }));
    fetchProvince(String(value));
  };

  const handleSelectProvinceChange = (value: string | number) => {
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        province_code: String(value)
      }
    }));
    fetchRegency(formData.detail?.country_code || '', String(value));
  };

  const handleSelectRegencyChange = (value: string | number) => {
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        regency_code: String(value)
      }
    }));
    fetchDistrict(
      formData.detail?.country_code || '',
      formData.detail?.province_code || '',
      String(value)
    );
  };

  const handleSelectDistrictChange = (value: string | number) => {
    setFormData(prev => ({
      ...prev,
      detail: {
        ...(prev.detail as NonNullable<ContactFull['detail']>),
        district_code: String(value)
      }
    }));
    fetchVillage(
      formData.detail?.country_code || '',
      formData.detail?.province_code || '',
      formData.detail?.regency_code || '',
      String(value)
    );
  };

  const handleTypeToggle = (typeCode: string) => {
    setSelectedTypes(prev => {
      const newTypes = prev.includes(typeCode)
        ? prev.filter(t => t !== typeCode)
        : [...prev, typeCode];
      
      // Update form data dengan types yang baru
      setFormData(prevData => ({
        ...prevData,
        types: newTypes.map(code => {
          const type = contactTypes.find(t => t.code === code);
          return { code: code, name: type?.name || code };
        })
      }));
      
      return newTypes;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (formData.types?.length === 0) {
        throw new Error('Silahkan pilih tipe kontak');
      }
      await contactService.update(id, formData as ContactFull, token?.access_token || '');
      toastSuccess({ title: 'Kontak berhasil disimpan' });
      router.push('/master/contact');
    } catch (error) {
      console.error('Error creating contact:', error);
      toastDanger({ title: 'Gagal menyimpan kontak', text: String(error) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchContact();
      fetchCountry();
    }
  }, [token, fetchContact, fetchCountry]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-4">
          <Button 
            onClick={() => router.push('/master/contact')}
            className="bg-gray-700 hover:bg-gray-600 p-2"
          >
            <FiArrowLeft />
          </Button>
          <h1 className="text-2xl font-bold">Lihat Kontak</h1>
        </div>
        
        {/* Form */}
        <div className="bg-gray-900 rounded-lg p-6 shadow">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Kolom Kiri: Informasi Pribadi */}
              <div className="space-y-4">
                <h2 className="text-lg font-medium">Informasi Pribadi</h2>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Sapaan *</label>
                  <Select
                    options={saluationOptions}
                    value={formData.saluation || ''}
                    onChange={handleSelectChange('saluation')}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Nama *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Jenis Identitas</label>
                  <Select
                    options={identityTypeOptions}
                    value={formData.detail?.identity_type || ''}
                    onChange={handleDetailSelectChange('identity_type')}
                    className="bg-gray-800 text-white px-4 py-2.5 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Nomor Identitas</label>
                  <input
                    type="text"
                    name="detail.identity_number"
                    value={formData.detail?.identity_number || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">NPWP</label>
                  <input
                    type="text"
                    name="detail.npwp"
                    value={formData.detail?.npwp || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
              </div>
              
              {/* Kolom Kanan: Informasi Kontak & Perusahaan */}
              <div className="space-y-4">
                <h2 className="text-lg font-medium">Informasi Kontak & Perusahaan</h2>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Perusahaan</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Telepon</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Telepon Alternatif</label>
                  <input
                    type="tel"
                    name="secondary_phone"
                    value={formData.secondary_phone || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Fax</label>
                  <input
                    type="text"
                    name="fax"
                    value={formData.fax || ''}
                    onChange={handleInputChange}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
              </div>
            </div>
            
            {/* Tipe Kontak */}
            <div>
              <h2 className="text-lg font-medium mb-4">Tipe Kontak *</h2>
              <div className="flex flex-wrap gap-2">
                {contactTypes.map(type => (
                  <Button
                    key={type.code}
                    type="button"
                    onClick={() => handleTypeToggle(type.code)}
                    className={`px-3 py-2 rounded-full text-sm ${
                      selectedTypes.includes(type.code)
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-700 text-gray-300'
                    }`}
                    disabled={true}
                  >
                    {type.name}
                  </Button>
                ))}
              </div>
            </div>
            
            {/* Alamat */}
            <div>
              <h2 className="text-lg font-medium mb-4">Alamat</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Negara</label>
                  <Select
                    options={countryOptions}
                    value={formData.detail?.country_code || ''}
                    onChange={handleSelectCountryChange}
                    placeholder="Silahkan pilih..."
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Provinsi</label>
                  <Select
                    options={provinceOptions}
                    value={formData.detail?.province_code || ''}
                    onChange={handleSelectProvinceChange}
                    placeholder="Silahkan pilih..."
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Kabupaten/Kota</label>
                  <Select
                    options={regencyOptions}
                    value={formData.detail?.regency_code || ''}
                    onChange={handleSelectRegencyChange}
                    placeholder="Silahkan pilih..."
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Kecamatan</label>
                  <Select
                    options={districtOptions}
                    value={formData.detail?.district_code || ''}
                    onChange={handleSelectDistrictChange}
                    placeholder="Silahkan pilih..."
                    disabled={true}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Kelurahan</label>
                  <Select
                    options={villageOptions}
                    value={formData.detail?.village_code || ''}
                    onChange={handleDetailSelectChange('village_code')}
                    placeholder="Silahkan pilih..."
                    disabled={true}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Alamat Lengkap</label>
                  <textarea
                    name="detail.address"
                    value={formData.detail?.address || ''}
                    onChange={handleInputChange}
                    rows={3}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg w-full"
                    disabled={true}
                  />
                </div>
              </div>
            </div>
            
            {/* Status */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                  className="rounded bg-gray-700 mr-2"
                    disabled={true}
                />
                <span className="text-sm">Kontak Aktif</span>
              </label>
            </div>
            
            {/* Tombol Aksi */}
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                onClick={() => router.push('/master/contact')}
                className="bg-[var(--danger)] hover:bg-[var(--danger)] text-white px-4 py-2 rounded-lg flex items-center"
              >
                Kembali
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}