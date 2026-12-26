import { IExtraRule } from '../link-rule';
import { IUserItem } from '../../theme/models/user';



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