import { Component, computed, DestroyRef, effect, inject, input, output, signal, untracked } from '@angular/core';
import { IMessageBase } from '../model';
import { IBlockItem } from '../../link-rule';
import { assetUri, twoPad } from '../../../theme/utils';

@Component({
    standalone: false,
    selector: 'app-msg-voice-node',
    templateUrl: './voice-node.component.html',
    styleUrls: ['./voice-node.component.scss']
})
export class VoiceNodeComponent {
    private readonly destroyRef = inject(DestroyRef);

    public readonly value = input.required<IMessageBase>();
    public readonly tapped = output<IBlockItem>();

    
    public readonly progress = signal(0);
    public readonly duration = signal(0);
    public readonly paused = signal(true);
    private src = '';
    private audioElement?: HTMLAudioElement;
    private booted = false;

    constructor() {
        effect(() => {
            this.value();
            untracked(() => {
                this.booted = false;
                this.src = this.getMediaSource(this.value());
            });
        });

        this.destroyRef.onDestroy(() => {
            if (this.paused()) {
                return;
            }
            this.audio.pause();
        });
    }

    private get audio(): HTMLAudioElement {
        if (!this.audioElement) {
            this.audioElement = document.createElement('audio');
            this.bindAudioEvent();
        }
        return this.audioElement;
    }

    public readonly formatProgress = computed(() => {
        return this.formatMinute(this.progress());
    });

    public readonly formatDuration = computed(() => {
        return this.formatMinute(this.duration());
    });

    public tapPlay() {
        if (!this.paused()) {
            this.audio.pause();
            return;
        }
        if (!this.booted) {
            this.audio.src = this.src;
            this.booted = true;
        }
        if (!this.src) {
            return;
        }
        this.audio.play();
    }

    public onProgressChange(i: number) {
        this.audio.currentTime = i;
        this.audio.play();
    }


    private bindAudioEvent() {
        const audio = this.audioElement!;
        audio.addEventListener('timeupdate', () => {
            if (isNaN(audio.duration) || !isFinite(audio.duration) || audio.duration <= 0) {
                this.progress.set(0);
                this.duration.set(0);
                return;
            }
            this.progress.set(audio.currentTime);
            this.duration.set(audio.duration);
        });
        audio.addEventListener('ended', () => {
            this.paused.set(true);
        });
        audio.addEventListener('pause', () => {
            this.paused.set(true);
        });
        audio.addEventListener('play', () => {
            this.paused.set(false);
        });
    }

    private formatMinute(time: number): string {
        return [Math.floor(time / 60), Math.floor(time % 60)].map(twoPad).join(':');
    }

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


}
