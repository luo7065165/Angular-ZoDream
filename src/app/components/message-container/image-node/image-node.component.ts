import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri } from '../../../theme/utils';

@Component({
    standalone: false,
    selector: 'app-msg-image-node',
    templateUrl: './image-node.component.html',
    styleUrls: ['./image-node.component.scss']
})
export class ImageNodeComponent {

    public readonly value = input.required<IMessageBase>();
    public readonly src = signal('');
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.src.set(this.getMediaSource(value));
            });
        });
    }

    public getMediaSource(item: IMessageBase) {
        if (!item.extra_rule || item.extra_rule.length < 1) {
            return assetUri(item.content);
        }
        const rule = item.extra_rule[0];
        if (item.type === 1) {
            return assetUri(rule.i);
        }
        if (item.type === 2 || item.type === 3) {
            return assetUri(rule['f']);
        }
        return assetUri(rule.s);
    }
}
