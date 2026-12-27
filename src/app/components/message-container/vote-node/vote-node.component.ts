import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

interface IVoteItem {
    content: string;
    amount: number;
    progress?: number;
}

@Component({
    standalone: false,
    selector: 'app-msg-vote-node',
    templateUrl: './vote-node.component.html',
    styleUrls: ['./vote-node.component.scss'],
    host: {
        '[class.--with-voteable]': 'voteable()'
    }
})
export class VoteNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly content = signal('');
    public readonly items = signal<IVoteItem[]>([]);
    public readonly voteable = signal(true);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.content.set(value.content);
                this.items.set(this.formatItems([
                    {content: 'p', amount: 50},
                    {content: 'p2', amount: 100},
                    {content: 'p3', amount: 10},
                    {content: 'p4', amount: 30},
                ]));
            });
        })
    }

    public tapVote(item: IVoteItem) {
        item.amount ++;
        this.items.update(this.formatItems);
        this.voteable.set(false);
    }

    private formatItems(items: IVoteItem[]): IVoteItem[] {
        let max = 1;
        for (const item of items) {
            if (!item.amount) {
                item.amount = 0;
            }
            max = Math.max(item.amount, max);
        }
        return items.map(i => {
            i.progress = i.amount * 100 / max; 
            return i;
        });
    }
}
