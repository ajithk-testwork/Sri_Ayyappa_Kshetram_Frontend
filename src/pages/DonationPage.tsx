import { FormEvent, useRef, useState } from 'react';
import { DonationRecord, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

interface DonationPageProps {
  onSubmitDonation: (donation: Omit<DonationRecord, 'referenceId' | 'createdAt'>) => DonationRecord;
}

const DONATION_PURPOSES = [
  {
    purpose: 'Annadhanam Fund',
    badge: 'Most Popular',
    badgeClass: 'bg-secondary-fixed text-on-secondary-fixed',
    icon: 'rice_bowl',
    description:
      'Support the sacred feeding of devotees and pilgrims with sanctified prasadam meals every day and during Mandala Pooja.',
  },
  {
    purpose: 'Nithya Pooja Endowment',
    badge: 'Daily Seva',
    badgeClass: 'bg-surface-variant text-on-surface-variant',
    icon: 'local_fire_department',
    description:
      'Contribute towards daily Usha Pooja, Uchikala Pooja, Athazha Pooja, oil lamps, flowers, and sacred abhishekam items.',
  },
  {
    purpose: 'Temple Maintenance & Development',
    badge: 'Heritage',
    badgeClass: 'bg-surface-variant text-on-surface-variant',
    icon: 'temple_hindu',
    description:
      'Preserve the granite mandapam, traditional wooden roofing, sanctum upkeep, and devotee amenities at K.K. Nagar.',
  },
  {
    purpose: 'Kodimaram & Festival Seva',
    badge: 'Utsavam',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    icon: 'celebration',
    description:
      'Support annual Panguni Uthram, Makara Vilakku, Vishu Kani, and temple flagstaff (Kodimaram) traditional ceremonies.',
  },
];

const QUICK_AMOUNTS = [501, 1001, 2501, 5001, 10001];

export function DonationPage({ onSubmitDonation }: DonationPageProps) {
  const [purpose, setPurpose] = useState('Annadhanam Fund');
  const [amount, setAmount] = useState('1001');
  const [devoteeName, setDevoteeName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<DonationRecord | null>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  const handleSelectPurposeCard = (selectedPurpose: string) => {
    setPurpose(selectedPurpose);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!devoteeName.trim() || !phone.trim()) {
      setErrorMsg('Please enter both Devotee Name and Phone Number.');
      return;
    }
    if (!numericAmount || numericAmount < 101) {
      setErrorMsg('Please enter an offering amount of ₹101 or more.');
      return;
    }
    setErrorMsg('');
    const record = onSubmitDonation({
      purpose,
      amount: numericAmount,
      devoteeName: devoteeName.trim(),
      phone: phone.trim(),
      email: email.trim(),
    });
    setConfirmation(record);
    setDevoteeName('');
    setPhone('');
    setEmail('');
    setTimeout(() => {
      confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full -mt-16 pt-28 pb-20 overflow-hidden bg-primary text-on-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.donationHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/70 to-primary" />
        <div className="relative max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <span className="font-label-md uppercase text-secondary-fixed tracking-widest">
                  Sri Ayyappa Kshetram • K.K. Nagar
                </span>
                <span className="w-12 h-px bg-secondary-fixed-dim/60" />
              </div>
              <h1 className="font-display-lg text-on-primary">Sacred Offerings &amp; Seva</h1>
              <p className="font-body-lg text-inverse-on-surface max-w-2xl">
                Every offering supports the daily worship, sacred Annadhanam, and preservation of
                our cherished Kerala-style shrine established in 1973.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="bg-primary-container/90 backdrop-blur-md p-space-lg rounded-lg shadow-lg flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined icon-filled text-[24px]">
                    volunteer_activism
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md uppercase text-secondary-fixed">Temple Trust</span>
                  <span className="font-title-md text-on-primary">100% Devotional Utilization</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 Donation Purposes */}
      <section className="w-full py-space-xl bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-md uppercase text-secondary">
                01. Select Sacred Cause
              </span>
              <h2 className="font-headline-lg text-primary">Donation Purposes</h2>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-md">
              Choose a dedicated fund below to pre-select your offering, or customize your
              contribution in the form.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            {DONATION_PURPOSES.map((item) => {
              const isSelected = purpose === item.purpose;
              return (
                <button
                  key={item.purpose}
                  type="button"
                  onClick={() => handleSelectPurposeCard(item.purpose)}
                  className={`group text-left p-space-lg rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-space-lg cursor-pointer ${
                    isSelected
                      ? 'bg-secondary-fixed/45 ring-2 ring-secondary'
                      : 'bg-surface-container-low hover:bg-surface-container'
                  }`}
                >
                  <div className="flex flex-col gap-space-md">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-12 h-12 rounded-lg transition-colors flex items-center justify-center ${
                          isSelected
                            ? 'bg-primary text-on-primary'
                            : 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-on-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[26px]">{item.icon}</span>
                      </div>
                      <span
                        className={`font-label-md uppercase px-space-sm py-space-xs rounded ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-headline-sm text-primary">{item.purpose}</h3>
                    <p className="font-body-sm text-on-surface-variant">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-space-sm">
                    <span className="font-label-lg text-secondary uppercase">
                      {isSelected ? 'Selected Cause' : 'Select Cause'}
                    </span>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 Devotee Offering Form & Office Desk */}
      <section className="w-full py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            <div className="lg:col-span-7 bg-surface-container-lowest p-space-lg sm:p-space-xl rounded-lg shadow-md">
              <div className="flex flex-col gap-space-xs mb-space-lg">
                <span className="font-label-md uppercase text-secondary">
                  02. Devotee Offering Form
                </span>
                <h2 className="font-headline-md text-primary">Make a Sacred Contribution</h2>
              </div>

              <form ref={formRef} className="flex flex-col gap-space-lg" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-lg text-on-surface uppercase" htmlFor="donation-purpose">
                    Donation Purpose
                  </label>
                  <div className="relative">
                    <select
                      id="donation-purpose"
                      name="purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      required
                      className="w-full bg-surface-container-low text-on-surface font-body-md px-space-md py-3 rounded-lg appearance-none focus:outline-2 focus:outline-primary focus:bg-surface-container cursor-pointer"
                    >
                      {DONATION_PURPOSES.map((p) => (
                        <option key={p.purpose} value={p.purpose}>
                          {p.purpose}
                        </option>
                      ))}
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                      expand_more
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-space-sm">
                  <label className="font-label-lg text-on-surface uppercase" htmlFor="custom-amount">
                    Donation Amount (INR)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-space-sm">
                    {QUICK_AMOUNTS.map((preset) => {
                      const active = Number(amount) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setAmount(String(preset))}
                          className={`font-title-md py-2.5 rounded-lg transition-colors cursor-pointer tabular-nums ${
                            active
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface-container-low hover:bg-secondary-container text-on-surface hover:text-on-secondary-container'
                          }`}
                        >
                          ₹{preset.toLocaleString('en-IN')}
                        </button>
                      );
                    })}
                  </div>
                  <div className="relative mt-space-xs">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-title-md text-on-surface-variant">
                      ₹
                    </span>
                    <input
                      id="custom-amount"
                      name="amount"
                      type="number"
                      min={101}
                      required
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Enter custom amount"
                      className="w-full bg-surface-container-low text-on-surface font-title-md pl-10 pr-space-md py-3 rounded-lg focus:outline-2 focus:outline-primary focus:bg-surface-container tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-lg text-on-surface uppercase" htmlFor="donor-name">
                      Devotee Name
                    </label>
                    <input
                      id="donor-name"
                      name="name"
                      type="text"
                      required
                      value={devoteeName}
                      onChange={(e) => setDevoteeName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full bg-surface-container-low text-on-surface font-body-md px-space-md py-3 rounded-lg focus:outline-2 focus:outline-primary focus:bg-surface-container"
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-lg text-on-surface uppercase" htmlFor="donor-phone">
                      Phone Number
                    </label>
                    <input
                      id="donor-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full bg-surface-container-low text-on-surface font-body-md px-space-md py-3 rounded-lg focus:outline-2 focus:outline-primary focus:bg-surface-container tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-lg text-on-surface uppercase" htmlFor="donor-email">
                    Email Address{' '}
                    <span className="text-on-surface-variant font-body-sm lowercase">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="donor-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="devotee@example.com"
                    className="w-full bg-surface-container-low text-on-surface font-body-md px-space-md py-3 rounded-lg focus:outline-2 focus:outline-primary focus:bg-surface-container"
                  />
                </div>

                <div className="bg-surface-container p-space-md rounded-lg flex items-start gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                    verified_user
                  </span>
                  <p className="font-body-sm text-on-surface-variant">
                    Official temple receipt and authorized payment instructions are provided upon
                    clicking <strong>Continue</strong> or directly at the Sri Ayyappa Kshetram
                    Temple Office.
                  </p>
                </div>

                {errorMsg && (
                  <p className="font-body-sm text-error bg-error-container px-space-md py-2 rounded-lg">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary-container hover:bg-primary text-on-primary font-label-lg uppercase py-4 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-space-sm cursor-pointer"
                >
                  <span>Continue</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              </form>

              {confirmation && (
                <div
                  ref={confirmationRef}
                  className="mt-space-lg bg-secondary-fixed p-space-lg rounded-lg flex flex-col gap-space-sm"
                >
                  <div className="flex items-center gap-space-sm text-on-secondary-fixed">
                    <span className="material-symbols-outlined icon-filled text-[24px]">
                      check_circle
                    </span>
                    <h3 className="font-headline-sm">Sankalpam Details Recorded</h3>
                  </div>
                  <p className="font-body-md text-on-secondary-fixed-variant">
                    Thank you, <strong>{confirmation.devoteeName}</strong>. Your offering of{' '}
                    <strong className="tabular-nums">
                      ₹{confirmation.amount.toLocaleString('en-IN')}
                    </strong>{' '}
                    towards <strong>&ldquo;{confirmation.purpose}&rdquo;</strong> has been registered
                    under Reference ID{' '}
                    <strong className="tabular-nums">{confirmation.referenceId}</strong>.
                  </p>
                  <p className="font-body-sm text-on-secondary-fixed-variant">
                    Please proceed with the authorized payment instructions provided by the Temple
                    Office, or present your reference at the K.K. Nagar Temple Counter to receive
                    your official stamped receipt.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 flex flex-col gap-space-lg">
              <div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md">
                <div className="w-full h-48 rounded-lg overflow-hidden">
                  <SacredImage
                    src={TEMPLE_IMAGES.donationAnnadhanam}
                    alt="Traditional brass Annadhanam vessels and banana leaf prasadam meal"
                    className="w-full h-full object-cover"
                    fallbackTitle="Annadhanam Seva"
                  />
                </div>
                <h3 className="font-headline-sm text-primary">Temple Office &amp; Receipt Desk</h3>
                <p className="font-body-sm text-on-surface-variant">
                  Devotees preferring in-person offerings or endowment registrations may visit the
                  Temple Administrative Office during darshan hours.
                </p>
                <div className="flex flex-col gap-space-xs pt-space-xs">
                  <div className="flex items-center gap-space-sm text-on-surface font-body-sm">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      schedule
                    </span>
                    <span className="tabular-nums">
                      Morning: 6:00 AM – 11:00 AM • Evening: 5:00 PM – 8:30 PM
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm text-on-surface font-body-sm">
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      location_on
                    </span>
                    <span>C.P.W.D Quarters, K.K. Nagar, Chennai – 600078</span>
                  </div>
                  <a
                    href="tel:+914423660000"
                    className="flex items-center gap-space-sm text-on-surface hover:text-primary font-body-sm tabular-nums"
                  >
                    <span className="material-symbols-outlined text-secondary text-[18px]">
                      call
                    </span>
                    <span>+91 44 2366 0000</span>
                  </a>
                </div>
              </div>

              <div className="bg-primary text-on-primary p-space-lg rounded-lg shadow-sm flex flex-col gap-space-sm">
                <span className="font-label-md uppercase text-secondary-fixed">
                  Swamiye Saranam Ayyappa
                </span>
                <p className="font-body-md text-inverse-on-surface">
                  &ldquo;Annadhanam is the highest form of charity. May Lord Ayyappa bless you and
                  your family with peace, health, and prosperity.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
