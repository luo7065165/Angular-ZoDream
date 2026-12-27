import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageContainerComponent } from './message-container.component';
import { MediaPlayerModule } from '../media-player/media-player.module';
import { ProgressModule } from '../progress';
import { LinkRuleModule } from '../link-rule';
import { TextNodeComponent } from './text-node/text-node.component';
import { ImageNodeComponent } from './image-node/image-node.component';
import { VoiceNodeComponent } from './voice-node/voice-node.component';
import { VideoNodeComponent } from './video-node/video-node.component';
import { FileNodeComponent } from './file-node/file-node.component';
import { ForwardNodeComponent } from './forward-node/forward-node.component';
import { BonusNodeComponent } from './bonus-node/bonus-node.component';
import { NewsNodeComponent } from './news-node/news-node.component';
import { ConfirmNodeComponent } from './confirm-node/confirm-node.component';
import { CallNodeComponent } from './call-node/call-node.component';
import { PageNodeComponent } from './page-node/page-node.component';
import { ContactNodeComponent } from './contact-node/contact-node.component';
import { ArticleNodeComponent } from './article-node/article-node.component';
import { VoteNodeComponent } from './vote-node/vote-node.component';
import { LotteryNodeComponent } from './lottery-node/lottery-node.component';
import { CrowdfundingNodeComponent } from './crowdfunding-node/crowdfunding-node.component';

@NgModule({
    imports: [
        CommonModule,
        ProgressModule,
        MediaPlayerModule,
        LinkRuleModule,
    ],
    declarations: [
        MessageContainerComponent,
        TextNodeComponent,
        ImageNodeComponent,
        VoiceNodeComponent,
        VideoNodeComponent,
        FileNodeComponent,
        ForwardNodeComponent,
        BonusNodeComponent,
        NewsNodeComponent,
        ConfirmNodeComponent,
        CallNodeComponent,
        PageNodeComponent,
        ContactNodeComponent,
        ArticleNodeComponent,
        VoteNodeComponent,
        LotteryNodeComponent,
        CrowdfundingNodeComponent,
    ],
    exports: [
        MessageContainerComponent,
    ]
})
export class MessageContainerModule { }
