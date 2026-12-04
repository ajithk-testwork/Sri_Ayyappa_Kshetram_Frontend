import { FormEvent, useState } from 'react';
import { InquiryRecord, TEMPLE_IMAGES } from '../data/templeData';
import { SacredImage } from '../components/SacredImage';

interface ContactUsPageProps {
  onSubmitInquiry: (inquiry: Omit<InquiryRecord, 'id' | 'createdAt'>) => InquiryRecord;
}

export function ContactUsPage({ onSubmitInquiry }: ContactUsPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Pooja Inquiry');
  const [message, setMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) return;
    const saved = onSubmitInquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
    });
    setSubmittedRecord(saved);
    setName('');
    setPhone('');
    setEmail('');
    setSubject('Pooja Inquiry');
    setMessage('');
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full -mt-16 pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-primary text-on-primary">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url('${TEMPLE_IMAGES.contactHero}')` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/50" />
        <div className="relative max-w-7xl mx-auto px-margin flex flex-col items-start gap-space-md">
          <div className="flex items-center gap-space-sm">
            <span className="font-label-md uppercase text-secondary-fixed tracking-widest">
              Sri Ayyappa Kshetram • Est. 1973
            </span>
            <span className="w-8 h-px bg-secondary-fixed/60" />
            <span className="font-label-md uppercase text-secondary-fixed-dim">
              K.K. Nagar, Chennai
            </span>
          </div>
          <h1 className="font-display-lg text-on-primary max-w-3xl">Reach the Sanctuary</h1>
          <p className="font-body-lg text-inverse-on-surface max-w-2xl">
            Whether you seek guidance on daily pooja timings, wish to sponsor an Annadanam, or need
            directions to our K.K. Nagar shrine, our temple office is here to assist every devotee
            with warmth and reverence.
          </p>
        </div>
      </section>

      {/* Main Two-Column Contact & Inquiry Section */}
      <section className="w-full py-space-xl lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            {/* Left Column: Address, Telephone, Email, Office Hours */}
            <div className="lg:col-span-5 flex flex-col gap-space-lg">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md uppercase text-secondary">Sanctuary Details</span>
                <h2 className="font-headline-md text-primary">Temple Office &amp; Address</h2>
              </div>

              <div className="bg-surface-container-low rounded-lg p-space-lg shadow-sm flex items-start gap-space-md transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div className="flex flex-col gap-space-xs min-w-0">
                  <h3 className="font-title-md text-on-surface">Temple Address</h3>
                  <p className="font-body-md text-on-surface-variant">
                    Sri Ayyappa Kshetram
                    <br />
                    C.P.W.D Quarters, K.K. Nagar
                    <br />
                    Chennai – 600078, Tamil Nadu
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-space-md">
                <a
                  href="tel:+914423660000"
                  className="bg-surface-container-low rounded-lg p-space-lg shadow-sm flex items-start gap-space-md transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div className="flex flex-col gap-space-xs min-w-0">
                    <h3 className="font-title-md text-on-surface">Telephone</h3>
                    <p className="font-body-md text-on-surface-variant tabular-nums">
                      +91 44 2366 0000
                    </p>
                    <span className="font-body-sm text-secondary">
                      Available during office hours
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:info@sriayyappakshetram.org"
                  className="bg-surface-container-low rounded-lg p-space-lg shadow-sm flex items-start gap-space-md transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div className="flex flex-col gap-space-xs min-w-0">
                    <h3 className="font-title-md text-on-surface">Email</h3>
                    <p className="font-body-md text-on-surface-variant truncate">
                      info@sriayyappakshetram.org
                    </p>
                    <span className="font-body-sm text-secondary">
                      For seva &amp; general inquiries
                    </span>
                  </div>
                </a>
              </div>

              <div className="bg-surface-container rounded-lg p-space-lg shadow-sm flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary">schedule</span>
                  <h3 className="font-title-md text-primary">Temple Office Hours</h3>
                </div>
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg px-space-md py-space-sm">
                    <span className="font-body-md text-on-surface">Morning Session</span>
                    <span className="font-label-lg text-primary tabular-nums">
                      06:00 AM – 11:00 AM
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-surface-container-lowest rounded-lg px-space-md py-space-sm">
                    <span className="font-body-md text-on-surface">Evening Session</span>
                    <span className="font-label-lg text-primary tabular-nums">
                      05:00 PM – 08:30 PM
                    </span>
                  </div>
                </div>
                <p className="font-body-sm text-on-surface-variant">
                  Open all days of the week. Extended hours apply during Mandala Makara Vilakku
                  season and special festival days.
                </p>
              </div>
            </div>

            {/* Right Column: Devotee Inquiry Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-lg lg:p-space-xl shadow-md">
              <div className="flex flex-col gap-space-xs mb-space-lg">
                <span className="font-label-md uppercase text-secondary">Write to Us</span>
                <h2 className="font-headline-md text-primary">Devotee Inquiry Form</h2>
                <p className="font-body-md text-on-surface-variant">
                  Share your questions regarding Vazhipadu bookings, Annadanam contributions, or
                  temple schedules.
                </p>
              </div>

              <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md uppercase text-on-surface" htmlFor="contact-name">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Karthik Subramanian"
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-2 focus:outline-primary focus:bg-surface focus:shadow-sm transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md uppercase text-on-surface" htmlFor="contact-phone">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-2 focus:outline-primary focus:bg-surface focus:shadow-sm transition-all tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md uppercase text-on-surface" htmlFor="contact-email">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="devotee@example.com"
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-2 focus:outline-primary focus:bg-surface focus:shadow-sm transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-md uppercase text-on-surface" htmlFor="inquiry-subject">
                      Subject
                    </label>
                    <select
                      id="inquiry-subject"
                      name="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-2 focus:outline-primary focus:bg-surface focus:shadow-sm transition-all cursor-pointer"
                    >
                      <option value="Pooja Inquiry">Pooja Inquiry</option>
                      <option value="Donation">Donation</option>
                      <option value="Temple Timings">Temple Timings</option>
                      <option value="General">General</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-space-xs">
                  <label className="font-label-md uppercase text-on-surface" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Please share your inquiry, preferred dates, or star (Nakshatram) details if applicable..."
                    className="w-full p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-2 focus:outline-primary focus:bg-surface focus:shadow-sm transition-all resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm">
                  <span className="font-body-sm text-on-surface-variant">
                    Our office typically responds within 24 hours.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-space-sm h-12 px-space-xl rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors font-label-lg uppercase shadow-sm cursor-pointer"
                  >
                    <span>Send Message</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </div>

                {submittedRecord && (
                  <div className="bg-secondary-fixed text-on-secondary-fixed rounded-lg p-space-md flex items-start gap-space-sm">
                    <span className="material-symbols-outlined icon-filled text-secondary mt-0.5">
                      check_circle
                    </span>
                    <p className="font-body-md">
                      Swamiye Saranam Ayyappa! Thank you, <strong>{submittedRecord.name}</strong>.
                      Your inquiry (Ref:{' '}
                      <strong className="tabular-nums">{submittedRecord.id}</strong>) regarding{' '}
                      <strong>{submittedRecord.subject}</strong> has been received by the Temple
                      Office. We will reach out to you shortly.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Directions */}
      <section className="w-full pb-space-xl lg:pb-24 bg-surface">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container rounded-xl p-space-lg lg:p-space-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md uppercase text-secondary">Pilgrim Transit</span>
                <h2 className="font-headline-md text-primary">Location &amp; Directions</h2>
              </div>
              <p className="font-body-md text-on-surface-variant">
                Situated in the peaceful residential enclave of C.P.W.D Quarters, K.K. Nagar, the
                temple is easily accessible from all parts of Chennai.
              </p>
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-start gap-space-sm bg-surface-container-low rounded-lg p-space-md">
                  <span className="material-symbols-outlined text-primary shrink-0">subway</span>
                  <div className="flex flex-col">
                    <span className="font-title-md text-on-surface">Nearest Metro</span>
                    <span className="font-body-sm text-on-surface-variant">
                      Ashok Nagar Metro &amp; Vadapalani Metro (approx. 2.5 km)
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-space-sm bg-surface-container-low rounded-lg p-space-md">
                  <span className="material-symbols-outlined text-primary shrink-0">
                    directions_bus
                  </span>
                  <div className="flex flex-col">
                    <span className="font-title-md text-on-surface">Bus Terminus</span>
                    <span className="font-body-sm text-on-surface-variant">
                      K.K. Nagar Bus Terminus &amp; PSBB School Landmark (5 min walk)
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 w-full h-80 lg:h-96 rounded-xl overflow-hidden shadow-md">
              <SacredImage
                src={TEMPLE_IMAGES.locationMap}
                alt="Map illustrating C.P.W.D Quarters, K.K. Nagar, Chennai temple surroundings"
                className="w-full h-full object-cover"
                fallbackTitle="C.P.W.D Quarters, K.K. Nagar, Chennai – 600078"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
