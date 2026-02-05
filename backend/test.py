import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText

# Set up the SMTP server (Gmail)
smtp_server = 'mail.linus.co.zw'
smtp_port = 587
sender_email = 'achiponda@linus.co.zw'
password = 'Genesis#2030#'  # Use an app password if 2FA is enabled

# Create the email message
message = MIMEMultipart()
message['From'] = sender_email
message['To'] = 'anesuishechiponda@gmail.com'
message['Subject'] = 'Test HTML Email'

# Write the HTML content
html_content = """
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Test Email</title>
</head>
<body>
    <h1>Hello, Gmail User!</h1>
    <p>This is a test email with HTML content.</p>
    <p>Best regards,<br>Your Company</p>
</body>
</html>
"""

# Attach the HTML content to the email message
message.attach(MIMEText(html_content, 'html'))

# Connect to the Gmail SMTP server and send the email
try:
    server = smtplib.SMTP(smtp_server, smtp_port)
    server.starttls()
    server.login(sender_email, password)
    server.sendmail(sender_email, 'recipient_email@gmail.com', message.as_string())
    print("Email sent successfully!")
except Exception as e:
    print(f"Error sending email: {e}")
finally:
    server.quit()
