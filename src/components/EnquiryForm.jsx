import { useState } from "react";
import "./EnquiryForm.css";

const initialState = {
  parentName: "",
  childName: "",
  phone: "",
  email: "",
  selectedBranch: "",
  childAge: "",
  message: "",
};

export default function EnquiryForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.parentName.trim()) errs.parentName = "Parent name is required.";
    if (!form.phone.trim()) {
      errs.phone = "Phone number is required.";
    } else if (!/^[+\d\s\-()]{7,15}$/.test(form.phone)) {
      errs.phone = "Please enter a valid phone number.";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!form.selectedBranch) {
      errs.selectedBranch = "Please select a branch.";
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    
    let text = `New Admission Enquiry\n\n`;
    text += `Parent / Guardian: ${form.parentName.trim()}\n`;
    if (form.childName.trim()) {
      text += `Child: ${form.childName.trim()}\n`;
    }
    text += `Phone: ${form.phone.trim()}\n`;
    if (form.email.trim()) {
      text += `Email: ${form.email.trim()}\n`;
    }
    text += `Branch: ${form.selectedBranch}\n`;
    if (form.childAge) {
      text += `Child's Age: ${form.childAge} Years\n`;
    }
    if (form.message.trim()) {
      text += `\nMessage:\n${form.message.trim()}\n`;
    }

    const encodedText = encodeURIComponent(text);
    // WhatsApp number for enquiries
    const whatsappUrl = `https://wa.me/919344722396?text=${encodedText}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(initialState);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="enquiry-form__success" role="alert">
        <div className="enquiry-form__success-icon" aria-hidden="true">💬</div>
        <h3>Ready to Send!</h3>
        <p>
          Your enquiry message is ready in WhatsApp. Please tap <strong>Send</strong> to submit it.
        </p>
        <button className="btn btn-secondary enquiry-form__success-reset" onClick={handleReset} style={{ marginTop: '1rem' }}>
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-form__row">
        <div className="enquiry-form__field">
          <label htmlFor="parentName">
            Parent / Guardian Name <span aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="parentName"
            name="parentName"
            value={form.parentName}
            onChange={handleChange}
            placeholder="Your full name"
            aria-required="true"
            aria-invalid={!!errors.parentName}
            aria-describedby={errors.parentName ? "parentName-error" : undefined}
          />
          {errors.parentName && (
            <span className="enquiry-form__error" id="parentName-error" role="alert">
              {errors.parentName}
            </span>
          )}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="childName">Child's Name</label>
          <input
            type="text"
            id="childName"
            name="childName"
            value={form.childName}
            onChange={handleChange}
            placeholder="Child's first name (optional)"
          />
        </div>
      </div>

      <div className="enquiry-form__row">
        <div className="enquiry-form__field">
          <label htmlFor="phone">
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 00000 00000"
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <span className="enquiry-form__error" id="phone-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com (optional)"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <span className="enquiry-form__error" id="email-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="enquiry-form__row">
        <div className="enquiry-form__field">
          <label htmlFor="selectedBranch">
            Which branch are you enquiring about? <span aria-hidden="true">*</span>
          </label>
          <select 
            id="selectedBranch" 
            name="selectedBranch" 
            value={form.selectedBranch} 
            onChange={handleChange}
            aria-required="true"
            aria-invalid={!!errors.selectedBranch}
            aria-describedby={errors.selectedBranch ? "selectedBranch-error" : undefined}
          >
            <option value="">Select Branch</option>
            <option value="Mudichur Branch">Mudichur Branch</option>
            <option value="Tambaram Branch">Tambaram Branch</option>
          </select>
          {errors.selectedBranch && (
            <span className="enquiry-form__error" id="selectedBranch-error" role="alert">
              {errors.selectedBranch}
            </span>
          )}
        </div>

        <div className="enquiry-form__field">
          <label htmlFor="childAge">Child's Age</label>
          <select id="childAge" name="childAge" value={form.childAge} onChange={handleChange}>
            <option value="">Select age (optional)</option>
            <option value="2">2 years</option>
            <option value="3">3 years</option>
            <option value="4">4 years</option>
            <option value="5">5 years</option>
            <option value="6">6 years</option>
          </select>
        </div>
      </div>

      <div className="enquiry-form__field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Any questions or information you'd like to share (optional)"
          rows={4}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg enquiry-form__submit"
      >
        Send Enquiry
      </button>
    </form>
  );
}

