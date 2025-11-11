import React from "react";


const Contact = () => {
return (
<section style={{ padding: '60px 7%' }}>
<div style={{ maxWidth: 800, margin: '0 auto' }}>
<h2>Contact SIT</h2>
<p>Send us an email at <a href="mailto:info@sits.example">suscomgroup.sits2018@gmail.com</a> (replace with your real address) or use this simple contact form.</p>


<form onSubmit={(e) => { e.preventDefault(); alert('Replace with real submit logic'); }}>
<div style={{ marginBottom: 12 }}>
<label>Name</label><br />
<input required style={{ width: '100%', padding: 8 }} />
</div>
<div style={{ marginBottom: 12 }}>
<label>Email</label><br />
<input required type="email" style={{ width: '100%', padding: 8 }} />
</div>
<div style={{ marginBottom: 12 }}>
<label>Message</label><br />
<textarea required style={{ width: '100%', padding: 8 }} rows={5} />
</div>
<button className="btn-primary" type="submit">Send</button>
</form>
</div>
</section>
);
};


export default Contact;