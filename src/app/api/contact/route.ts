import { NextRequest, NextResponse } from "next/server";

export type ContactInquiry = {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  createdAt: string;
};

const inquiries: ContactInquiry[] = [];

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Partial<ContactInquiry>;

  const { name, email, company, message } = body;

  if (!name?.trim() || !email?.trim() || !company?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 },
    );
  }

  const inquiry: ContactInquiry = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: email.trim(),
    company: company.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  inquiries.push(inquiry);

  return NextResponse.json({ success: true, inquiry }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ count: inquiries.length, inquiries });
}
