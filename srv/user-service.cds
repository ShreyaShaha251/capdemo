using my.bookshop as my from '../db/schema';

service UserService {
  @requires: 'authenticated-user'
  entity Books   as projection on my.Books;

  entity Authors as projection on my.Authors;

}
