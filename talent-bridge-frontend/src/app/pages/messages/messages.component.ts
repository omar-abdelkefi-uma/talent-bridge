import { Component, OnInit, AfterViewChecked, ElementRef, ViewChild } from '@angular/core';
import { I18nService } from '../../services/i18n.service';
import { ToastService } from '../../services/toast.service';
import { Contact, ChatMessage } from '../../models/message';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss']
})
export class MessagesComponent implements OnInit, AfterViewChecked {
  @ViewChild('msgEnd') msgEnd!: ElementRef;

  contacts: Contact[] = [
    { id:1, name:'Sophie Martin', title:'HR Manager · Capgemini', avatar:'SM', color:'#4F46E5', unread:2,
      messages:[
        { text:"Hello! I saw your profile and I'm very interested in your Angular skills.", fromMe:false },
        { text:"Hi Sophie, thank you! I'd love to learn more about the opportunity.", fromMe:true },
        { text:"Great! Can we schedule a call this week?", fromMe:false },
      ]},
    { id:2, name:'Léa Rousseau', title:'Tech Lead · BNP Paribas', avatar:'LR', color:'#F59E0B', unread:0,
      messages:[
        { text:"Hello Léa, I just applied for the Full Stack position at BNP Digital.", fromMe:true },
        { text:"Thanks! We'll review your application and get back to you soon.", fromMe:false },
      ]},
    { id:3, name:'Karim Benali', title:'Freelance Developer', avatar:'KB', color:'#10B981', unread:1,
      messages:[
        { text:"Hey! Saw your post about n8n automation — how did you set it up?", fromMe:false },
        { text:"Sure! I'll send you the workflow template shortly.", fromMe:true },
      ]},
    { id:4, name:'Ahmed Zidane', title:'DevOps Engineer · Thales', avatar:'AZ', color:'#06B6D4', unread:0,
      messages:[
        { text:"Do you have experience with Docker and Kubernetes?", fromMe:false },
        { text:"Yes, 3 years experience with both in production environments.", fromMe:true },
      ]},
  ];

  activeContact = this.contacts[0];
  messageInput = '';
  showNewMsg = false;
  newMsgTo = '';
  newMsgBody = '';
  searchQuery = '';

  autoReplies = [
    "Thanks for reaching out!","Sounds great, let me check!",
    "I'll get back to you shortly.","That works for me!",
    "Let's schedule a call to discuss further."
  ];

  constructor(public i18n: I18nService, private toast: ToastService) {}
  ngOnInit() {}

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  scrollToBottom() {
    try { this.msgEnd?.nativeElement?.scrollIntoView({ behavior: 'smooth' }); } catch {}
  }

  t(k: string) { return this.i18n.t(k); }

  get filteredContacts(): Contact[] {
    const q = this.searchQuery.toLowerCase();
    return q ? this.contacts.filter(c => c.name.toLowerCase().includes(q)) : this.contacts;
  }

  select(c: Contact) { this.activeContact = c; c.unread = 0; }

  send(e?: KeyboardEvent) {
    if (e && e.key !== 'Enter') return;
    const text = this.messageInput.trim();
    if (!text) return;
    this.activeContact.messages.push({ text, fromMe: true, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
    this.messageInput = '';
    setTimeout(() => {
      const reply = this.autoReplies[Math.floor(Math.random() * this.autoReplies.length)];
      this.activeContact.messages.push({ text: reply, fromMe: false, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) });
    }, 1400);
  }

  sendNew() {
    if (!this.newMsgTo || !this.newMsgBody) { this.toast.show('⚠️ Please fill all fields.'); return; }
    this.toast.show(`✅ Message sent to ${this.newMsgTo}!`);
    this.showNewMsg = false;
    this.newMsgTo = ''; this.newMsgBody = '';
  }

  totalUnread(): number { return this.contacts.reduce((s,c) => s + c.unread, 0); }
}
