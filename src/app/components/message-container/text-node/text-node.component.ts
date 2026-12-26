import { Component, input, output } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

@Component({
    standalone: false,
    selector: 'app-msg-text-node',
    templateUrl: './text-node.component.html',
    styleUrls: ['./text-node.component.scss'],
})
export class TextNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly tapped = output<IBlockItem>();
}
