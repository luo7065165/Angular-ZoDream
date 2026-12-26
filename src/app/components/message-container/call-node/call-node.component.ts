import { Component, effect, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

@Component({
    standalone: false,
    selector: 'app-msg-call-node',
    templateUrl: './call-node.component.html',
    styleUrls: ['./call-node.component.scss'],
    host: {
        '[class.--with-ask]': 'state() === 0',
        '[class.--with-call]': 'state() === 1',
    }
})
export class CallNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly content = signal('');
    public readonly state = signal(0);
    public readonly tapped = output<IBlockItem>();

    constructor() {
        effect(() => {
            const value = this.value();
            untracked(() => {
                this.content.set(value.content);
            });
        })
    }

    public tapAccept() {
        this.state.set(1);
    }

    public tapRefuse() {
        this.state.set(2);
    }

    public tapHangUp() {
        this.state.set(3);
    }
}
