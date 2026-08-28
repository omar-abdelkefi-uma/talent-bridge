import { Component, OnInit } from '@angular/core';
import { I18nService } from '../../services/i18n.service';
import { ToastService } from '../../services/toast.service';
import { Post } from '../../models/post';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html',
  styleUrls: ['./feed.component.scss']
})
export class FeedComponent implements OnInit {
  filter: 'all'|'opportunity'|'tip' = 'all';
  composeText = '';
  postType: 'general'|'opportunity'|'tip' = 'general';

  posts: Post[] = [
    { id:1, author:'Sophie Martin', role:'HR Manager · Capgemini', avatar:'SM', color:'#4F46E5',
      type:'opportunity', timeAgo:'2h', likes:14, comments:3, liked:false,
      body:'🚀 We are hiring! Looking for a Senior Angular Developer to join our Paris team. CDI, 3 days remote. DM me or apply! #Angular #Jobs #Paris' },
    { id:2, author:'Karim Benali', role:'Job Seeker · UX Designer', avatar:'KB', color:'#10B981',
      type:'tip', timeAgo:'4h', likes:28, comments:7, liked:false,
      body:'💡 Tip: Always tailor your cover letter to the company culture. Generic letters get ignored. I used TalentBridge AI and got 3x more callbacks! #JobSearch #CareerTips' },
    { id:3, author:'Léa Rousseau', role:'Tech Lead · BNP Paribas', avatar:'LR', color:'#F59E0B',
      type:'opportunity', timeAgo:'1d', likes:41, comments:12, liked:false,
      body:'📣 BNP Digital is looking for 2 Full Stack devs (Angular + Spring Boot). Competitive salary. Send CV to talent@bnp-digital.fr #FinTech #FullStack' },
    { id:4, author:'Ahmed Zidane', role:'Freelance Developer', avatar:'AZ', color:'#06B6D4',
      type:'tip', timeAgo:'2d', likes:19, comments:5, liked:false,
      body:'Automated my job search with n8n + TalentBridge! Got 24 applications sent in 2 days while focusing on interview prep 🤖 #n8n #Automation #JobHunt' },
  ];

  people = [
    { name:'Ibrahim Diallo', title:'Data Scientist',   av:'ID', color:'#06B6D4' },
    { name:'Claire Morin',   title:'Product Manager',  av:'CM', color:'#F59E0B' },
    { name:'Youssef Tazi',   title:'DevOps Engineer',  av:'YT', color:'#4F46E5' },
  ];

  recruiters = [
    { name:'Sophie Martin', company:'Capgemini', av:'SM', color:'#4F46E5' },
    { name:'Théo Bernard',  company:'Thales',    av:'TB', color:'#10B981' },
  ];

  trending = ['#Angular','#RemoteWork','#JobSearch','#AI','#Freelance','#Tech','#Paris'];

  constructor(public i18n: I18nService, private toast: ToastService) {}
  ngOnInit() {}
  t(k: string) { return this.i18n.t(k); }

  get filtered(): Post[] {
    return this.filter === 'all' ? this.posts : this.posts.filter(p => p.type === this.filter);
  }

  toggleLike(post: Post) {
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }

  publish() {
    if (!this.composeText.trim()) { this.toast.show('⚠️ Write something first.'); return; }
    this.posts.unshift({
      id: Date.now(), author: 'You', role: 'Job Seeker', avatar: 'ME',
      color: '#4F46E5', type: this.postType, timeAgo: 'just now',
      likes: 0, comments: 0, liked: false, body: this.composeText.trim()
    });
    this.composeText = '';
    this.toast.show('✅ Post published!');
  }

  badgeClass(type: string) {
    return type === 'opportunity' ? 'badge-blue' : type === 'tip' ? 'badge-cyan' : 'badge-green';
  }
  badgeLabel(type: string) {
    return type === 'opportunity' ? '💼 Opportunity' : type === 'tip' ? '💡 Tip' : '📝 General';
  }
}
