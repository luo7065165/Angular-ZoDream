import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

interface ILinkItem {
    name: string;
    url: string;
}

@Component({
    standalone: false,
    selector: 'app-msg-article-node',
    templateUrl: './article-node.component.html',
    styleUrls: ['./article-node.component.scss']
})
export class ArticleNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly content = signal('');
    public readonly items = signal<ILinkItem[]>([]);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.content.set(value.content);
                this.items.set(value.extra_rule?.map(i => {
                    return {
                        name: i.s,
                        url: i.l!
                    };
                }) ?? []);
            });
        })
    }
}
