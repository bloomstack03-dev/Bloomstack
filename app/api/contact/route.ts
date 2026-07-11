import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, phone, subject: enquirySubject, message, type } = body

    let subject: string
    let html: string

    if (type === 'subscribe') {
      subject = `New Newsletter Subscriber — ${email}`
      html = `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
          <h2 style="color:#6C2BD9">New Subscriber</h2>
          <p><strong>Email:</strong> ${email}</p>
        </div>
      `
      await transporter.sendMail({
        from: `"Bloomstack" <${process.env.GMAIL_USER}>`,
        to: 'bloomstack03@gmail.com',
        replyTo: email,
        subject,
        html,
      })
      await transporter.sendMail({
        from: `"Bloomstack" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Welcome to Bloomstack updates!',
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;background:#f9f9f9;border-radius:12px">
            <div style="text-align:center;margin-bottom:28px">
              <h1 style="margin:0;font-size:28px;color:#6C2BD9">Bloomstack</h1>
            </div>
            <h2 style="color:#111;font-size:20px;margin:0 0 12px">You're on the list!</h2>
            <p style="color:#444;line-height:1.7;margin:0 0 16px">
              Thanks for subscribing. You'll be the first to hear about new projects, launches, and updates from Bloomstack.
            </p>
            <p style="color:#444;line-height:1.7;margin:0 0 28px">
              In the meantime, explore our work at
              <a href="https://bloomstack.in" style="color:#6C2BD9;text-decoration:none">bloomstack.in</a>.
            </p>
            <div style="border-top:1px solid #e0e0e0;padding-top:20px;text-align:center;color:#888;font-size:13px">
              <p style="margin:0">Bloomstack · Bhubaneswar, India</p>
              <p style="margin:6px 0 0">
                <a href="https://bloomstack.in" style="color:#6C2BD9;text-decoration:none">bloomstack.in</a>
              </p>
            </div>
          </div>
        `,
      })
      return NextResponse.json({ success: true })
    } else {
      subject = `New Enquiry from ${name} — ${enquirySubject || 'Contact Form'}`
      html = `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto">
          <h2 style="color:#6C2BD9">New Contact Form Submission</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#666;width:100px"><strong>Name</strong></td><td style="padding:8px 0">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#666"><strong>Email</strong></td><td style="padding:8px 0">${email}</td></tr>
            <tr><td style="padding:8px 0;color:#666"><strong>Phone</strong></td><td style="padding:8px 0">${phone || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666"><strong>Subject</strong></td><td style="padding:8px 0">${enquirySubject || '—'}</td></tr>
          </table>
          <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
          <p style="color:#666"><strong>Message</strong></p>
          <p style="white-space:pre-wrap">${message}</p>
        </div>
      `
    }

    await transporter.sendMail({
      from: `"Bloomstack" <${process.env.GMAIL_USER}>`,
      to: 'bloomstack03@gmail.com',
      replyTo: email,
      subject,
      html,
    })
    console.log('✅ Notification sent to bloomstack03@gmail.com')

    if (type !== 'subscribe' && email) {
      await transporter.sendMail({
        from: `"Bloomstack" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Thank you for contacting Bloomstack!',
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;background:#f9f9f9;border-radius:12px">
            <div style="text-align:center;margin-bottom:28px">
              <h1 style="margin:0;font-size:28px;color:#6C2BD9">Bloomstack</h1>
            </div>
            <h2 style="color:#111;font-size:20px;margin:0 0 12px">Thank you for reaching out, ${name}!</h2>
            <p style="color:#444;line-height:1.7;margin:0 0 16px">
              We've received your message and our team will get back to you as soon as possible — usually within one business day.
            </p>
            <p style="color:#444;line-height:1.7;margin:0 0 28px">
              In the meantime, feel free to explore our work at
              <a href="https://bloomstack.in" style="color:#6C2BD9;text-decoration:none">bloomstack.in</a>.
            </p>
            <div style="border-top:1px solid #e0e0e0;padding-top:20px;text-align:center;color:#888;font-size:13px">
              <p style="margin:0">Bloomstack · Bhubaneswar, India</p>
              <p style="margin:6px 0 0">
                <a href="https://bloomstack.in" style="color:#6C2BD9;text-decoration:none">bloomstack.in</a>
              </p>
            </div>
          </div>
        `,
      })
    }

    console.log('✅ Auto-reply sent to', email)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('❌ Email error:', err)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
