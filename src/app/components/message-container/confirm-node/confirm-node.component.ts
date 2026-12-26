import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IBlockItem } from '../../link-rule';
import { IMessageBase } from '../model';

@Component({
    standalone: false,
    selector: 'app-msg-confirm-node',
    templateUrl: './confirm-node.component.html',
    styleUrls: ['./confirm-node.component.scss']
})
export class ConfirmNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly header = signal('提示');
    public readonly content = signal('');
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.content.set(value.content);
            });
        })
    }
}
