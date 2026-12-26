import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri } from '../../../theme/utils';


interface IArticleItem {
    title: string;
    thumb?: string;
    description?: string;
}

@Component({
    standalone: false,
    selector: 'app-msg-page-node',
    templateUrl: './page-node.component.html',
    styleUrls: ['./page-node.component.scss']
})
export class PageNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly content = signal('');
    public readonly items = signal<IArticleItem[]>([
        {title: 'p'},
        {title: 'p2'},
        {title: 'p2'},
        {title: 'p3'},
    ]);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.content.set(value.content);
            });
        })
    }

    public formatAsset(val?: string) {
        return assetUri(val);
    }

}
