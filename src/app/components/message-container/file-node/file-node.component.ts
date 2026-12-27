import { Component, computed, input, output, signal } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri } from '../../../theme/utils';
import { interval, takeWhile } from 'rxjs';

@Component({
    standalone: false,
    selector: 'app-msg-file-node',
    templateUrl: './file-node.component.html',
    styleUrls: ['./file-node.component.scss']
})
export class FileNodeComponent {
    public readonly value = input.required<IMessageBase>();
    public readonly isLoading = signal(false);
    public readonly progress = signal(0);
    public readonly tapped = output<IBlockItem>();


    public readonly iconStyle = computed(() => {
        if (!this.isLoading()) {
            return {};
        }
        const value = this.progress();
        const offset = Math.abs(value) * 360 / 100;
        const next = Math.min(offset + 1, 360);
        return {
            background: `conic-gradient(#ccc ${offset}deg ,#0000 ${next}deg)`
        }
    });

    private getMediaSource(item: IMessageBase) {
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
        if (this.isLoading()) {
            return;
        }
        const data = this.value();
        if (!data.extra_rule || data.extra_rule.length < 1) {
            return;
        }
        const rule = data.extra_rule[0];
        this.progress.set(0);
        this.isLoading.set(true);
        this.tapped.emit({
            type: 5,
            content: data.content,
            file: rule['f']
        });
        interval(500).pipe(
            takeWhile(() => this.isLoading(), true)
        ).subscribe(() => {
            const value = this.progress();
            if (value >= 100) {
                this.isLoading.set(false);
                this.progress.set(0);
                return;
            }
            this.progress.set(value + 1);
        });
    }
}
