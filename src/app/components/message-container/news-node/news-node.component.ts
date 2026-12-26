import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri } from '../../../theme/utils';

interface IArticleItem {
    title: string;
    thumb: string;
    description: string;
}

@Component({
    standalone: false,
    selector: 'app-msg-news-node',
    templateUrl: './news-node.component.html',
    styleUrls: ['./news-node.component.scss']
})
export class NewsNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly items = signal<IArticleItem[]>([]);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.items.set(Array.isArray(value.content) ? value.content : JSON.parse(value.content));
            });
        })
    }

    public tapNewsItem(item: any) {
        this.tapped.emit({...item, type: 80});
    }
    
    public formatAsset(val?: string) {
        return assetUri(val);
    }
}
