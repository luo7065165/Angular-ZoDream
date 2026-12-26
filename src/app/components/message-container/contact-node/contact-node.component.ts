import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { IUser } from '../../../theme/models/user';

@Component({
    standalone: false,
    selector: 'app-msg-contact-node',
    templateUrl: './contact-node.component.html',
    styleUrls: ['./contact-node.component.scss']
})
export class ContactNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly data = signal<IUser|null>(null);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.data.set(JSON.parse(value.content));
            });
        })
    }
}
