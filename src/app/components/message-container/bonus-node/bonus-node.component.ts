import { Component, input, output, signal } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

@Component({
    standalone: false,
    selector: 'app-msg-bonus-node',
    templateUrl: './bonus-node.component.html',
    styleUrls: ['./bonus-node.component.scss'],
    host: {
        '[class.--with-open]': 'isOpen()'
    }
})
export class BonusNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly isOpen = signal(false);
    public readonly tapped = output<IBlockItem>();

    public tapOpen() {
        this.isOpen.set(true);
    }
}
