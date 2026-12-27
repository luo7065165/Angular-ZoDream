import { IExtraRule } from '../link-rule';
import { IUserItem } from '../../theme/models/user';

export enum MessageNodeType {
    Text = 0,
    Image = 1,
    Video = 2,
    Voice = 3,
    File = 4,
    Forward = 60,
    Bonus = 66,
    Call = 50,
    Contact = 55,
    Article = 81,
    Confirm = 90,
    News = 80,
    Page = 88,
    Vote = 70,
    Lottery = 71,
    Crowdfunding = 72,
    
    Tooltip = 99
}

export enum MessageSendState {
    Sending,
    Sent,
    Failure
}

export interface IMessageBase {
    id?:         number;
    type:       number;
    content:    string;
    created_at: any;
    extra_rule?: IExtraRule[];
    user:       IUserItem;
    quote?: IMessageBase;

    is_expired?: boolean;
    is_open?: boolean;
    is_checked?: boolean;
    send_state: 0|1|2; // 发送状态 sending|sent|failure
}