import { Component, input, OnInit, output } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';

@Component({
    standalone: false,
    selector: 'app-msg-forward-node',
    templateUrl: './forward-node.component.html',
    styleUrls: ['./forward-node.component.scss']
})
export class ForwardNodeComponent {
    public readonly value = input.required<IMessageBase>();

    public readonly tapped = output<IBlockItem>();
}
