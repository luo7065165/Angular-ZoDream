import { Component, ElementRef, HostListener, computed, effect, inject, input, model, output, untracked } from '@angular/core';
import { IBlockItem } from '../link-rule';
import { assetUri, formatAgo } from '../../theme/utils';
import { IMessageBase } from './model';

@Component({
    standalone: false,
    selector: 'app-message-container',
    templateUrl: './message-container.component.html',
    styleUrls: ['./message-container.component.scss'],
    host: {
        class: 'message-container'
    }
})
export class MessageContainerComponent {
    private element = inject<ElementRef<HTMLDivElement>>(ElementRef);


    public readonly items = model<IMessageBase[]>([]);
    public readonly more = input(false);
    public readonly maxTime = input(600000);
    public readonly currentId = input<string | number>();
    public readonly multiple = input(false);
    public readonly loadMore = output<number>();
    public readonly tapped = output<IBlockItem>();

    private scrollable = true;
    private minId = 0;

    public readonly formatItems = computed<IMessageBase[]>(() => {
        if (this.items().length < 1) {
            return [];
        }
        const sortItems = this.items();
        sortItems.sort((a, b) => {
            a.created_at = this.formatTime(a.created_at);
            b.created_at = this.formatTime(b.created_at);
            if (a.created_at < b.created_at) {
                return -1;
            }
            if (a.created_at > b.created_at) {
                return 1;
            }
            return 0;
        });
        this.minId = this.items()[0].id!;
        const items = [];
        let lastTime: Date|undefined;
        const now = new Date();
        const exist = [];
        for (const item of sortItems) {
            if (item.id && exist.indexOf(item.id) >= 0) {
                continue;
            }
            const time = this.formatTime(item.created_at);
            if (!lastTime || this.diffTime(time, lastTime) > this.maxTime()) {
                lastTime = time;
                items.push(<IMessageBase>{
                    type: 99,
                    content: formatAgo(time, now)
                });
            }
            if (item.id) {
                exist.push(item.id);
            }
            if (!item.extra_rule) {
                item.extra_rule = [];
            } else if (typeof item.extra_rule === "string") {
                item.extra_rule = JSON.parse(item.extra_rule);
            }
            items.push(item);
        }
        return items;
    });

    constructor() {
        effect(() => {
            this.items();
            untracked(() => {
                if (this.scrollable) {
                    this.scrollBottom();
                }
            });
        });
    }

    @HostListener('scroll', ['$event'])
    public onScroll(event: Event) {
        const target = event.target as HTMLDivElement;
        const y = target.scrollTop + target.offsetHeight;
        this.scrollable = target.scrollHeight < y + 10;
    }

    public toggleCheck(item: IMessageBase) {
        item.is_checked = !item.is_checked;
    }

    public onRuleTap(item: any) {
        this.tapped.emit(item);
    }

    public formatAsset(val?: string) {
        return assetUri(val);
    }

    public messageIsUser(item: IMessageBase) {
        return item.user && item.user.id && this.currentId() === item.user.id;
    }

    public tapMore() {
        if (!this.more()) {
            return;
        }
        this.loadMore.emit(this.minId);
    }

    public scrollBottom() {
        setTimeout(() => {
            const ele = this.element.nativeElement;
            ele.scrollTo({
                top: ele.scrollHeight
            });
        }, 100);
    }

    /**
     * 新发送的追加到前面
     * @param items 
     */
    public prepend(items: IMessageBase[]) {
        if (items && items.length > 0) {
            this.items.update(v => {
                return [...items, ...v];
            });
        }
    }

    /**
     * 历史记录加载到后面
     * @param items 
     */
    public append(items: IMessageBase[]) {
        if (items && items.length > 0) {
            this.items.update(v => [...v, ...items]);
        }
    }

    private formatTime(date: any): Date {
        if (typeof date === 'number') {
            return new Date(date * 1000);
        }
        if (typeof date === 'string') {
            return new Date(/^\d+$/.test(date) ? parseInt(date, 10) * 1000 : date);
        }
        return date;
    }

    private diffTime(current: Date, last: Date): number {
        return Math.abs(current.getTime() - last.getTime());
    }

}
