import { Component, input, output } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri } from '../../../theme/utils';

@Component({
    standalone: false,
    selector: 'app-msg-file-node',
    templateUrl: './file-node.component.html',
    styleUrls: ['./file-node.component.scss']
})
export class FileNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly tapped = output<IBlockItem>();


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

    public tapDownload() {
        const data = this.value();
        if (!data.extra_rule || data.extra_rule.length < 1) {
            return;
        }
        const rule = data.extra_rule[0];
        this.tapped.emit({
            type: 5,
            content: data.content,
            file: rule['f']
        });
    }
}
