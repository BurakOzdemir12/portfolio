import React, {useRef, useState} from 'react'
import emailjs from '@emailjs/browser';
const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: '', email: '', message: ''
    })
    const handleChange = ({target: {name, value}}) => {
        setForm({...form, [name]: value})
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            await emailjs.send('service_5chz6kh', 'template_qpq7wka', {
                    title: form.name,
                    name: form.name,
                    to_name: "Burak",
                    from_email: form.email,
                    to_email: "burakozdemir.1223@gmail.com",
                    message: form.message,
                },
                'XyVBBqWwx_qa3qFUJ'
            );
            setLoading(false);
            alert('your message has been sent successfully. I will get back to you as soon as possible. Thank you.')
            setForm({
                name: '', email: '', message: ''
            });

        } catch (e) {
            setLoading(false);
            alert('Something went wrong. Please try again. ' + e)
        }


    };
    return (<section id="contact">
        <div className="relative min-h-screen  flex items-center justify-center flex-col">
            <img src="/assets/terminal.png" alt="terminal background" className="absolute inset-0 min-h-screen"/>
            <div className="contact-container">
                <h3 className="head-text">Contact</h3>
                <p className="text-lg text-amber-50">I'm open to work as a Frontend Developer, Game Developer</p>
                <form ref={formRef} onSubmit={handleSubmit} className="mt-12 flex flex-col space-y-7">
                    <label className="space-y-3">
                        <span className="field-label">
                            Full Name/ Company Name
                        </span>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="field-input"
                            placeholder="John Doe/ Company?"
                        />
                    </label>
                    <label className="space-y-3">
                        <span className="field-label">
                            Email
                        </span>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                            className="field-input"
                            placeholder="JohnDoe@gmail.com?"
                        />
                    </label>
                    <label className="space-y-">
                        <span className="field-label">
                            Your Message
                        </span>
                        <textarea
                            rows={5}
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            required
                            className="field-input"
                            placeholder="Hi almighty developer, please work with us."
                        />
                    </label>
                    <button type="submit" className=" cursor-pointer field-btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message'}
                        <img src="/assets/arrow-up.png" alt="Arrow Up" className="field-btn_arrow"/>
                    </button>
                </form>
            </div>
        </div>
    </section>)
}
export default Contact
